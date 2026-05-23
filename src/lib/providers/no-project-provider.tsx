import { useEffect, useState, type ReactNode } from "react";

import CreateProjectDialog from "@/src/features/projects/components/dialogs/create-project-dialog";
import { useUserProjects } from "@/src/features/projects/hooks/use-user-projects";

const NoProjectProvider = ({ children }: { children: ReactNode }) => {
  const { data: projects, isSuccess } = useUserProjects();
  const [open, setOpen] = useState(false);

  const hasProjects = (projects?.data.length ?? 0) > 0;

  useEffect(() => {
    if (!isSuccess) {
      return;
    }

    setOpen(!hasProjects);
  }, [isSuccess, hasProjects]);

  return (
    <>
      {children}
      <CreateProjectDialog open={open} setOpen={setOpen} />
    </>
  );
};

export default NoProjectProvider;
