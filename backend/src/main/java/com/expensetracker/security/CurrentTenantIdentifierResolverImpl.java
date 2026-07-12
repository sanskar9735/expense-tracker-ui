package com.expensetracker.security;

import org.hibernate.context.spi.CurrentTenantIdentifierResolver;
import org.springframework.stereotype.Component;

@Component
public class CurrentTenantIdentifierResolverImpl implements CurrentTenantIdentifierResolver<String> {

    @Override
    public String resolveCurrentTenantIdentifier() {
        String tenantId = TenantContext.getCurrentTenant();
        if (tenantId != null) {
            return tenantId;
        }
        // Fallback for non-tenant specific operations (like login/register if needed)
        return "DEFAULT"; 
    }

    @Override
    public boolean validateExistingCurrentSessions() {
        return true;
    }
}
