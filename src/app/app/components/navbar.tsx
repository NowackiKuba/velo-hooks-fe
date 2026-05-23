import Logo from "@/src/components/logo";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { useMe } from "@/src/features/users/hooks/use-me";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const Navbar = () => {
  const { data: me } = useMe();

  return (
    <div className="w-full px-8 py-3 border-b border-border shadow-md flex items-center justify-between">
      <div className="flex items-center gap-2">
        <SidebarTrigger />
        <Logo size="sm" variant="default" />
        <p className="font-bold">VeLo.</p>
      </div>
      <div>
        <Avatar>
          <AvatarImage />
          <AvatarFallback className="bg-primary text-primary-foreground">
            {me?.username?.[0]?.toUpperCase()}
          </AvatarFallback>
        </Avatar>
      </div>
    </div>
  );
};

export default Navbar;
