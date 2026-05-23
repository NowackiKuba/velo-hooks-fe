import { Outlet } from "react-router-dom";
import AuthCard from "./components/auth-card";

const AuthLayout = () => {
  return (
    <div className="flex h-screen w-full flex-col items-center justify-center bg-linear-to-br from-muted/40 via-background to-muted/20 px-6">
      <AuthCard>
        <Outlet />
      </AuthCard>
    </div>
  );
};

export default AuthLayout;
