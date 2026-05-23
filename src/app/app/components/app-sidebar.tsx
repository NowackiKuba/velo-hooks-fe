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
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Check,
  ChevronRight,
  ChevronsUpDown,
  FolderKanban,
  Home,
  Plus,
  Settings2,
  type LucideIcon,
  LayoutDashboard,
  Milestone,
  Logs,
  ChevronLeft,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";

import { useUserProjects } from "@/src/features/projects/hooks/use-user-projects";
import type { Project } from "@/src/features/projects/types";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

type RouteChild = {
  id: string;
  name: string;
  path: string;
  color?: string;
};

type Route = {
  id: string;
  name: string;
  path: string;
  icon: LucideIcon;
  children?: RouteChild[];
};

function ProjectAvatar({
  name,
  color,
  className,
}: {
  name: string;
  color: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex size-8 shrink-0 items-center justify-center rounded-xl text-sm font-semibold text-white shadow-sm ring-1 ring-black/10 [--radius:0.625rem]",
        className,
      )}
      style={{ backgroundColor: color }}
    >
      {name.charAt(0).toUpperCase()}
    </div>
  );
}

function ProjectDot({ color }: { color: string }) {
  return (
    <span
      className="size-2 shrink-0 rounded-full ring-1 ring-black/10"
      style={{ backgroundColor: color }}
    />
  );
}

function isActivePath(path: string, pathname: string) {
  if (path === "/app/home") {
    return pathname === path;
  }

  return pathname === path || pathname.startsWith(`${path}/`);
}

const AppSidebar = () => {
  const { pathname } = useLocation();
  const { data: projectsPage } = useUserProjects();
  const projects = projectsPage?.data ?? [];
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({});

  const projectIdFromPath = useMemo(() => {
    const match = pathname.match(/^\/app\/projects\/([^/]+)/);
    return match?.[1];
  }, [pathname]);

  useEffect(() => {
    if (!projects.length) {
      setSelectedProject(null);
      return;
    }

    const fromPath = projectIdFromPath
      ? projects.find((project) => project.id === projectIdFromPath)
      : undefined;

    setSelectedProject(fromPath ?? projects[0]);
  }, [projects, projectIdFromPath]);

  const isSectionOpen = (route: Route) => {
    if (openSections[route.id] !== undefined) {
      return openSections[route.id];
    }

    return pathname.startsWith(route.path);
  };

  const isProjectDir = useMemo(() => {
    return !!pathname.includes("project");
  }, [pathname]);

  const routes = useMemo<Route[]>(() => {
    return isProjectDir && selectedProject
      ? [
          {
            id: "details",
            name: "Details",
            path: `/app/projects/${selectedProject.id}`,
            icon: LayoutDashboard,
          },
          {
            id: "endpoints",
            name: "Endpoints",
            path: `/app/projects/${selectedProject.id}/endpoints`,
            icon: Milestone,
          },
          {
            id: "logs",
            name: "All Logs",
            path: `/app/projects/${selectedProject.id}/logs`,
            icon: Logs,
          },
        ]
      : [
          {
            id: "home",
            name: "Home",
            path: "/app/home",
            icon: Home,
          },
          {
            id: "projects",
            name: "Projects",
            path: "/app/projects",
            icon: FolderKanban,
            children: projects.map((project) => ({
              id: project.id,
              name: project.name,
              path: `/app/projects/${project.id}`,
              color: project.color,
            })),
          },
          {
            id: "settings",
            name: "Settings",
            path: "/app/settings",
            icon: Settings2,
          },
        ];
  }, [isProjectDir, projects, selectedProject]);

  const toggleSection = (id: string, route: Route) => {
    setOpenSections((current) => ({
      ...current,
      [id]: !isSectionOpen(route),
    }));
  };

  return (
    <Sidebar collapsible="offcanvas">
      <SidebarHeader className="border-b border-sidebar-border/60">
        <SidebarMenu>
          <SidebarMenuItem>
            {isProjectDir && (
              <Link
                className={buttonVariants({
                  size: "sm",
                  variant: "ghost",
                })}
                to={"/app/home"}
              >
                <ChevronLeft />
                Back
              </Link>
            )}
          </SidebarMenuItem>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild disabled={!selectedProject}>
                <SidebarMenuButton
                  size="lg"
                  className="h-12 gap-3 px-2 data-[state=open]:bg-sidebar-accent"
                >
                  {selectedProject ? (
                    <>
                      <ProjectAvatar
                        name={selectedProject.name}
                        color={selectedProject.color}
                      />
                      <div className="grid min-w-0 flex-1 text-left leading-tight">
                        <span className="truncate text-xs font-medium tracking-wide text-muted-foreground uppercase">
                          Project
                        </span>
                        <span className="truncate text-sm font-semibold">
                          {selectedProject.name}
                        </span>
                      </div>
                    </>
                  ) : (
                    <div className="grid min-w-0 flex-1 text-left leading-tight">
                      <span className="truncate text-xs font-medium tracking-wide text-muted-foreground uppercase">
                        Project
                      </span>
                      <span className="truncate text-sm font-semibold text-muted-foreground">
                        No projects
                      </span>
                    </div>
                  )}
                  <ChevronsUpDown className="ml-auto size-4 shrink-0 text-muted-foreground" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg p-1.5"
                align="start"
                side="bottom"
                sideOffset={4}
              >
                <DropdownMenuLabel className="px-2 py-1.5 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                  Projects
                </DropdownMenuLabel>
                {projects.map((project) => (
                  <DropdownMenuItem
                    key={project.id}
                    onClick={() => setSelectedProject(project)}
                    className="gap-3 rounded-md px-2 py-2 normal-case tracking-normal"
                  >
                    <ProjectAvatar name={project.name} color={project.color} />
                    <span className="flex-1 truncate font-medium">
                      {project.name}
                    </span>
                    {selectedProject?.id === project.id && (
                      <Check className="size-4 text-primary" />
                    )}
                  </DropdownMenuItem>
                ))}
                <DropdownMenuSeparator className="my-1.5" />
                <DropdownMenuItem className="gap-3 rounded-md px-2 py-2 normal-case tracking-normal text-muted-foreground">
                  <div className="flex size-8 items-center justify-center rounded-lg border border-dashed border-border bg-muted/40 [--radius:0.625rem]">
                    <Plus className="size-4" />
                  </div>
                  <span className="font-medium">New project</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {routes.map((route) => {
                const Icon = route.icon;
                const active = isActivePath(route.path, pathname);
                const isOpen = isSectionOpen(route);

                if (!route.children?.length) {
                  return (
                    <SidebarMenuItem key={route.id}>
                      <SidebarMenuButton asChild isActive={active}>
                        <Link to={route.path}>
                          <Icon />
                          <span>{route.name}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                }

                return (
                  <SidebarMenuItem key={route.id}>
                    <SidebarMenuButton
                      isActive={active}
                      onClick={() => toggleSection(route.id, route)}
                    >
                      <Icon />
                      <span>{route.name}</span>
                      <ChevronRight
                        className={cn(
                          "ml-auto size-4 text-muted-foreground transition-transform duration-200",
                          isOpen && "rotate-90",
                        )}
                      />
                    </SidebarMenuButton>
                    {isOpen && (
                      <SidebarMenuSub>
                        {route.children.map((child) => (
                          <SidebarMenuSubItem key={child.id}>
                            <SidebarMenuSubButton
                              asChild
                              isActive={pathname === child.path}
                            >
                              <Link to={child.path}>
                                {child.color ? (
                                  <ProjectDot color={child.color} />
                                ) : null}
                                <span>{child.name}</span>
                              </Link>
                            </SidebarMenuSubButton>
                          </SidebarMenuSubItem>
                        ))}
                      </SidebarMenuSub>
                    )}
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border/60">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" className="h-12 gap-3 px-2">
              <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-violet-500 text-xs font-semibold text-white [--radius:0.625rem]">
                K
              </div>
              <div className="grid min-w-0 flex-1 text-left leading-tight">
                <span className="truncate text-sm font-semibold">Kuba</span>
                <span className="truncate text-xs text-muted-foreground">
                  kuba@velo.app
                </span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
};

export default AppSidebar;
