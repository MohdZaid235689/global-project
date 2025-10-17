import {
    FiberManualRecord as IconPoint,
    AttachMoney as IconCurrencyDollar,
    AccountCircle as IconUserCircle,
    Inventory as IconPackage,
    Dashboard as IconDashboard, // Added Dashboard icon
    VerifiedUser as IconUserCheck,
    VpnKey as IconKey,
    Analytics as IconFileAnalytics,
    AccountBalance as IconBuildingBank,
    ListAlt as IconListDetails,
    Webhook as IconWebhook,
    Api as IconApi
} from '@mui/icons-material';
import { ROLES } from '../route/RoleConfig';

// Helper function to check role access
const hasRoleAccess = (allowedRoles = [], userRole) => {
    if (!allowedRoles || allowedRoles.length === 0) return true;
    if (userRole === ROLES.SUPERADMIN) return true;
    return allowedRoles.includes(userRole);
};

// Filter menu items based on user role
const filterMenuItems = (items, userRole) => {
    console.log("items--> ", items);
    return items
        .map(item => {
            if (item.navlabel) return item;
            if (item.children) {
                const filteredChildren = filterMenuItems(item.children, userRole);
                if (filteredChildren.length > 0) {
                    return {
                        ...item,
                        children: filteredChildren
                    };
                }
                return null;
            }
            return hasRoleAccess(item.roles, userRole) ? item : null;
        })
        .filter(Boolean);
};

const menuItems = [
    {
        title: 'Dashboard',
        icon: IconDashboard, // Changed to Dashboard icon
        href: '/dashboard',
        chip: 'New',
        chipColor: 'secondary',
        roles: [ROLES.ADMIN, ROLES.SALESEXECUTIVE, ROLES.USER, ROLES.SUPERADMIN]
    },
    {
        navlabel: true,
        subheader: 'Home',
    },
    {
        title: 'User Manage',
        icon: IconUserCircle,
        href: '/user-management/',
        roles: [ROLES.ADMIN, ROLES.SUPERADMIN],
        children: [
            {
                title: 'User List',
                icon: IconPoint,
                href: '/user-management/users',
                roles: [ROLES.ADMIN, ROLES.SUPERADMIN]
            },
            {
                title: 'Register User',
                icon: IconPoint,
                href: '/user-management/register',
                roles: [ROLES.ADMIN, ROLES.SUPERADMIN]
            },
        ],
    },
    {
        title: 'Manage Quotes',
        icon: IconFileAnalytics,
        href: '/quotes/',
        roles: [ROLES.ADMIN, ROLES.SALESEXECUTIVE],
        children: [
            {
                title: 'All Quotes',
                icon: IconPoint,
                href: '/quotes/all-quotes',
                roles: [ROLES.ADMIN, ROLES.SALESEXECUTIVE]
            }
        ],
    },
];

// Custom hook to get role-filtered menu items
export const useMenuItems = () => {
    const userRole = localStorage.getItem('role'); // Get role directly from localStorage
    return filterMenuItems(menuItems, userRole);
};

export default useMenuItems;
