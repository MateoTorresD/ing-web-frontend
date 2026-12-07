import { createBrowserRouter, Navigate } from "react-router";
import { AuthenticatedRoute } from "./modules/auth/guards/authenticated.guard";
import { NotAuthenticatedRoute } from "./modules/auth/guards/not-authenticated.guard";
import { RoleRoute } from "./modules/auth/guards/role.guard";
import { AdminLayout } from "./layouts/admin.layout";
import { LoginPage } from "./modules/auth/pages/login.page";
import { RoleName } from "./modules/roles/enums/role-name.enum";
import { VehiclesPage } from "./modules/vehicles/pages/vehicles.page";
import { WarehousesPage } from "./modules/warehouses/pages/warehouses.page";
import { UsersPage } from "./modules/users/pages/users.page";

export const appRouter = createBrowserRouter([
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
      { index: true, element: <Navigate to="/users" replace /> },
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
