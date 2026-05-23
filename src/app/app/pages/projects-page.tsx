import { useParams } from "react-router-dom";

const ProjectsPage = () => {
  const { projectId } = useParams();

  return (
    <div>
      <h1 className="text-2xl font-bold">
        {projectId ? `Project ${projectId}` : "Projects"}
      </h1>
      <p className="mt-2 text-muted-foreground">
        {projectId
          ? "Project workspace coming soon."
          : "Select a project from the sidebar."}
      </p>
    </div>
  );
};

export default ProjectsPage;
