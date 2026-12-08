import { createBrowserRouter } from "react-router";
import { AuthenticatedRoute } from "./modules/auth/guards/authenticated.guard";
import { NotAuthenticatedRoute } from "./modules/auth/guards/not-authenticated.guard";
import { RoleRoute } from "./modules/auth/guards/role.guard";
import { AdminLayout } from "./layouts/admin.layout";
import { HomeRedirect } from "./modules/auth/guards/home-redirect";
import { LoginPage } from "./modules/auth/pages/login.page";
import { RoleName } from "./modules/roles/enums/role-name.enum";
import { VehiclesPage } from "./modules/vehicles/pages/vehicles.page";
import { WarehousesPage } from "./modules/warehouses/pages/warehouses.page";
import { OrdersImportPage } from "./modules/orders/pages/orders-import.page";
import { MyRoutePage } from "./modules/plans/pages/my-route.page";
import { PlanDetailPage } from "./modules/plans/pages/plan-detail.page";
import { PlansPage } from "./modules/plans/pages/plans.page";
import { OrdersPage } from "./modules/orders/pages/orders.page";
import { UsersPage } from "./modules/users/pages/users.page";

export const appRouter = createBrowserRouter([
  {
    index: true,
    element: (
      <AuthenticatedRoute>
        <HomeRedirect />
      </AuthenticatedRoute>
    ),
  },
  {
    // Operation routes: administrators and planners.
    element: (
      <AuthenticatedRoute>
        <RoleRoute roles={[RoleName.ADMIN, RoleName.PLANNER]}>
          <AdminLayout />
        </RoleRoute>
      </AuthenticatedRoute>
    ),
    children: [
      { path: "/orders", element: <OrdersPage /> },
      { path: "/orders/import", element: <OrdersImportPage /> },
      { path: "/plans", element: <PlansPage /> },
      { path: "/plans/:uuid", element: <PlanDetailPage /> },
    ],
  },
  {
    // Driver routes: only drivers.
    element: (
      <AuthenticatedRoute>
        <RoleRoute roles={[RoleName.DRIVER]}>
          <AdminLayout />
        </RoleRoute>
      </AuthenticatedRoute>
    ),
    children: [{ path: "/my-route", element: <MyRoutePage /> }],
  },
  {
    // Administration routes: only administrators.
    element: (
      <AuthenticatedRoute>
        <RoleRoute roles={[RoleName.ADMIN]}>
          <AdminLayout />
        </RoleRoute>
      </AuthenticatedRoute>
    ),
    children: [
      { path: "/users", element: <UsersPage /> },
      { path: "/warehouses", element: <WarehousesPage /> },
      { path: "/vehicles", element: <VehiclesPage /> },
    ],
  },
  {
    path: "/auth/login",
    element: (
      <NotAuthenticatedRoute>
        <LoginPage />
      </NotAuthenticatedRoute>
    ),
  },
]);
