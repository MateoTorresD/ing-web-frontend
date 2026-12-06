import { Outlet } from "react-router";

import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { AppSidebar } from "./app-sidebar";

export const AdminLayout = () => (
  <SidebarProvider>
    <AppSidebar />
    <SidebarInset>
      <header className="flex h-12 items-center border-b px-4">
        <SidebarTrigger />
      </header>
      <Outlet />
    </SidebarInset>
  </SidebarProvider>
);
