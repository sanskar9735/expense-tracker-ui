package com.expensetracker.service;

import com.expensetracker.dto.AuthRequest;
import com.expensetracker.dto.AuthResponse;
import com.expensetracker.dto.RegisterRequest;
import com.expensetracker.model.Role;
import com.expensetracker.model.Tenant;
import com.expensetracker.model.User;
import com.expensetracker.repository.TenantRepository;
import com.expensetracker.repository.UserRepository;
import com.expensetracker.security.JwtUtil;
import com.expensetracker.security.TenantContext;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final TenantRepository tenantRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    private final AuthenticationManager authenticationManager;

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        // Temporarily clear tenant context to allow global lookup/creation
        TenantContext.clear();
        
        Tenant tenant = tenantRepository.findByDomain(request.getTenantDomain())
                .orElseGet(() -> {
                    if (request.getTenantName() == null) {
                        throw new IllegalArgumentException("Tenant name required for new tenant");
                    }
                    Tenant newTenant = Tenant.builder()
                            .id(UUID.randomUUID().toString())
                            .name(request.getTenantName())
                            .domain(request.getTenantDomain())
                            .build();
                    return tenantRepository.save(newTenant);
                });

        if (userRepository.existsByUsername(request.getUsername())) {
            throw new IllegalArgumentException("Username already exists");
        }

        User user = User.builder()
                .tenantId(tenant.getId())
                .username(request.getUsername())
                .password(passwordEncoder.encode(request.getPassword()))
                .email(request.getEmail())
                .role(request.getRole() != null ? request.getRole() : Role.EMPLOYEE)
                .build();
        
        // Ensure Hibernate saves with the right tenant
        TenantContext.setCurrentTenant(tenant.getId());
        userRepository.save(user);

        String jwtToken = jwtUtil.generateToken(user, tenant.getId());
        
        return AuthResponse.builder()
                .token(jwtToken)
                .tenantId(tenant.getId())
                .username(user.getUsername())
                .role(user.getRole().name())
                .build();
    }

    public AuthResponse authenticate(AuthRequest request) {
        TenantContext.clear();
        
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getUsername(),
                        request.getPassword()
                )
        );
        
        User user = userRepository.findByUsername(request.getUsername())
                .orElseThrow();
                
        String jwtToken = jwtUtil.generateToken(user, user.getTenantId());
        
        return AuthResponse.builder()
                .token(jwtToken)
                .tenantId(user.getTenantId())
                .username(user.getUsername())
                .role(user.getRole().name())
                .build();
    }
}
