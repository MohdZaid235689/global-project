import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import LoginPage from '../pages/auth/LoginPage';
import LayoutComponent from '../layout/LayoutComponent';
import AllQuotes from '../pages/sales/AllQuotes';
import AddQuote from '../pages/sales/AddQuote';
import AccessoriesTable from '../pages/admin/AllAccessories';
import VehiclePricingTable from '../pages/admin/PriceList';
import Dashboard from '../pages/dashboard/Dashboard';
import InsurancePlansManagement from '../pages/admin/InsuranceManagement';
import DiscountSchemesManagement from '../pages/admin/AllScheme';
import { RoleBasedGuard } from './RoleBasedGaurd';
import { ROLES } from './RoleConfig';
import { Navigate } from 'react-router-dom';
import Error403 from '../components/Error403';
import NotFound from '../components/NotFound';
import ComponentDemo from '../components/ui/ComponentDemo';
import FormDemo from '../components/forms/FormDemo';
import TableDemo from '../components/ui/TableDemo';
import { CompaniesDemo } from '../pages';
const Routes = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <LoginPage />,
    },
    {
      path: '/component-demo',
      element: <ComponentDemo />,
    },
    {
      path: '/form-demo',
      element: <FormDemo />,
    },
    {
      path: '/demo',
      element: <CompaniesDemo />,
    },
    {
      path: '/table-demo',
      element: <TableDemo />,
    },
    
    {
      path: '/dashboard',
      element: <LayoutComponent />,
      children: [
        {
          index: true,
          element: (
            <RoleBasedGuard allowedRoles={[ROLES.USER, ROLES.ADMIN, ROLES.SUPERADMIN, ROLES.SALESEXECUTIVE]}>
              <Dashboard role={localStorage.getItem('role')} />
            </RoleBasedGuard>
          )
        }
      ]
    },
    {
      path: '/quotes',
      element: <LayoutComponent />,
      children: [
        {
          path: 'all-quotes',
          element: (
            <RoleBasedGuard allowedRoles={[ROLES.ADMIN, ROLES.SALESEXECUTIVE]}>
              <AllQuotes />
            </RoleBasedGuard>
          ),
        },
        {
          path: 'add-quote',
          element: (
            <RoleBasedGuard allowedRoles={[ROLES.ADMIN, ROLES.SALESEXECUTIVE]}>
              <AddQuote />
            </RoleBasedGuard>
          )
        }
      ]
    },
    {
      path: '/accessories',
      element: <LayoutComponent />,
      children: [
        {
          path: 'all-accessories',
          element: (
            <RoleBasedGuard allowedRoles={[ ROLES.SUPERADMIN]}>
              <AccessoriesTable />
            </RoleBasedGuard>
          ),
        }
      ]
    },
    {
      path: '/accessories',
      element: <LayoutComponent />,
      children: [
        {
          path: 'companies',
          element: (
            
              <CompaniesDemo />
          ),
        }
      ]
    },
    {
      path: '/prices',
      element: <LayoutComponent />,
      children: [
        {
          path: 'all-prices',
          element: (
            <RoleBasedGuard allowedRoles={[ROLES.ADMIN, ROLES.SUPERADMIN]}>
              <VehiclePricingTable />
            </RoleBasedGuard>
          ),
        }
      ]
    },
    {
      path: '/insurance',
      element: <LayoutComponent />,
      children: [
        {
          path: 'all-policies',
          element: (
            <RoleBasedGuard allowedRoles={[ROLES.ADMIN, ROLES.SUPERADMIN]}>
              <InsurancePlansManagement />
            </RoleBasedGuard>
          ),
        }
      ]
    },
    {
      path: '/scheme',
      element: <LayoutComponent />,
      children: [
        {
          path: 'all-schemes',
          element: (
            <RoleBasedGuard allowedRoles={[ROLES.ADMIN, ROLES.SUPERADMIN]}>
              <DiscountSchemesManagement />
            </RoleBasedGuard>
          ),
        }
      ]
    },
    { path: '*', element: <Navigate to="/auth/404" /> },
    { path: '/auth/403', element: <Error403 /> },
    { path: '/auth/404', element: <NotFound /> },
  ]);

  return (
    <RouterProvider router={router} />
  );
};

export default Routes;
