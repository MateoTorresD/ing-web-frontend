import { Navigate } from "react-router";
import { RoleName } from "@/modules/roles/enums/role-name.enum";
import { NoAccessPage } from "../pages/no-access.page";
import { useAuthStore } from "../store/auth.store";

/** Sends each role to its first screen. */
export const HomeRedirect = () => {
  const role = useAuthStore((s) => s.user?.role?.name);

  if (role === RoleName.ADMIN) return <Navigate to="/users" replace />;
  if (role === RoleName.PLANNER) return <Navigate to="/orders" replace />;
  if (role === RoleName.DRIVER) return <Navigate to="/my-route" replace />;

  return <NoAccessPage />;
};
