export type Project = {
  id: string;
  name: string;
  color: string;
  createdAt: string;
  updatedAt: string;
};

export type PaginatedProjects = {
  data: Project[];
  page: {
    limit: number;
    offset: number;
    count: number;
    totalCount: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
};
