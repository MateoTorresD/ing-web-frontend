import { LogOut, Truck, Users, Warehouse } from "lucide-react";
import { NavLink, useLocation } from "react-router";

import { Button } from "@/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { useAuthStore } from "@/modules/auth/store/auth.store";

const NAV_ITEMS = [
  { to: "/users", label: "Usuarios", icon: Users },
  { to: "/warehouses", label: "Bodegas", icon: Warehouse },
  { to: "/vehicles", label: "Vehículos", icon: Truck },
];

export const AppSidebar = () => {
  const { pathname } = useLocation();
  const user = useAuthStore((s) => s.user);

  return (
    <Sidebar>
      <SidebarHeader className="px-4 py-3">
        <span className="text-lg font-semibold">Optimizador de rutas</span>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Administración</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
                <SidebarMenuItem key={to}>
                  <SidebarMenuButton
                    render={<NavLink to={to} />}
                    isActive={pathname.startsWith(to)}
                  >
                    <Icon />
                    <span>{label}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="gap-2 p-4">
        {user && (
          <div className="text-sm">
            <p className="font-medium">
              {user.person.firstName} {user.person.lastName}
            </p>
            <p className="text-muted-foreground">{user.username}</p>
          </div>
        )}
        <Button
          variant="outline"
          onClick={() => useAuthStore.getState().logout()}
        >
          <LogOut />
          Cerrar sesión
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
};
