package com.expensetracker.dto;

import com.expensetracker.model.Role;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class RegisterRequest {
    private String tenantDomain; // to identify which tenant they belong to, or create a new one
    private String tenantName;   // if creating a new tenant
    private String username;
    private String password;
    private String email;
    private Role role; // Usually ADMIN if creating new tenant, otherwise EMPLOYEE/MANAGER
}
