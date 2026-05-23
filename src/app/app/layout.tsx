import { Outlet } from "react-router-dom";
import Navbar from "./components/navbar";
import { SidebarProvider } from "@/components/ui/sidebar";
import AppSidebar from "./components/app-sidebar";
import NoProjectProvider from "@/src/lib/providers/no-project-provider";
import { ProjectWebhookConnectionProvider } from "@/src/lib/providers/project-webhook-provider";

const layout = () => {
  return (
    <SidebarProvider>
      <NoProjectProvider>
        <ProjectWebhookConnectionProvider>
          <AppSidebar />
          <div className="flex h-svh w-full min-w-0 flex-1 flex-col">
            <Navbar />
            <div className="flex-1 overflow-auto p-8">
              <Outlet />
            </div>
          </div>
        </ProjectWebhookConnectionProvider>
      </NoProjectProvider>
    </SidebarProvider>
  );
};

export default layout;
