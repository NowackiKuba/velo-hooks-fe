import { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import QueryProvider from "./lib/providers/query-provider";
import { ThemeProvider } from "./lib/providers/theme-provider";

const AuthLayout = lazy(() => import("./app/auth/layout"));
const LoginPage = lazy(() => import("./app/auth/pages/login-page"));
const RegisterPage = lazy(() => import("./app/auth/pages/register-page"));

const AppLayout = lazy(() => import("./app/app/layout"));
const HomePage = lazy(() => import("./app/app/pages/home"));
const ProjectsPage = lazy(() => import("./app/app/pages/projects-page"));
const EndpointsPage = lazy(
  () => import("./app/app/pages/projects/endpoints-page"),
);
const EndpointDetailsPage = lazy(
  () => import("./app/app/pages/projects/endpoint-details-page"),
);
const ProjectDetailsPage = lazy(
  () => import("./app/app/pages/projects/project-details-page"),
);
const SettingsPage = lazy(() => import("./app/app/pages/settings-page"));

const router = createBrowserRouter([
  {
    path: "/auth",
    element: <AuthLayout />,
    children: [
      { path: "register", element: <RegisterPage /> },
      { path: "login", element: <LoginPage /> },
    ],
  },
  {
    path: "/app",
    element: <AppLayout />,
    children: [
      { path: "home", element: <HomePage /> },
      { path: "projects", element: <ProjectsPage /> },
      { path: "projects/:projectId", element: <ProjectDetailsPage /> },
      { path: "projects/:projectId/endpoints", element: <EndpointsPage /> },
      {
        path: "projects/:projectId/endpoints/:endpointId",
        element: <EndpointDetailsPage />,
      },
      { path: "settings", element: <SettingsPage /> },
    ],
  },
]);

const Router = () => (
  <Suspense fallback={null}>
    <QueryProvider>
      <ThemeProvider>
        <RouterProvider router={router} />
      </ThemeProvider>
    </QueryProvider>
  </Suspense>
);

export default Router;
