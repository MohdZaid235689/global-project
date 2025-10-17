export const ROLES = {
    SUPERADMIN: 'SUPERADMIN',
    ADMIN: 'ADMIN',
    SALESMANAGER: 'SALESMANAGER',
    SALESEXECUTIVE: 'SALESEXECUTIVE',
    USER: 'USER' // Added missing USER role
};

export const roleConfig = {
    // Dashboard routes
    '/dashboard': [ROLES.ADMIN, ROLES.SALESMANAGER, ROLES.SUPERADMIN, ROLES.SALESEXECUTIVE, ROLES.USER],
    
    // Quotes routes - Fixed path names
    '/quotes/all-quotes': [ROLES.ADMIN, ROLES.SALESEXECUTIVE],
    '/quotes/add-quote': [ROLES.ADMIN, ROLES.SALESEXECUTIVE],
    
    // Other routes
    '/accessories/all-accessories': [ROLES.ADMIN],
    '/prices/all-prices': [ROLES.ADMIN],
    '/insurance/all-policies': [ROLES.ADMIN],
    '/scheme/all-schemes': [ROLES.ADMIN],
};

// Helper functions
export const hasRouteAccess = (path, userRole) => {
    if (!path || !userRole) return false;

    // Super admin has access to everything
    if (userRole === ROLES.SUPERADMIN) return true;

    const allowedRoles = roleConfig[path];
    return allowedRoles ? allowedRoles.includes(userRole) : true;
};

export const getAuthorizedRoutes = (userRole) => {
    if (!userRole) return [];
    return Object.keys(roleConfig).filter(path => hasRouteAccess(path, userRole));
};

export const getDefaultRoute = (role) => {
    switch (role) {
        case ROLES.SUPERADMIN:
        case ROLES.ADMIN:
        case ROLES.SALESEXECUTIVE:
        case ROLES.SALESMANAGER:
        case ROLES.USER:
            return '/dashboard';
        default:
            return '/';
    }
};
