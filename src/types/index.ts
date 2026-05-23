export type BaseFilters = {
  limit?: number;
  offset?: number;
  orderBy?: "asc" | "desc";
  orderByField?: string;
};

export type Page<T> = {
  data: T[];
  page: {
    count: number;
    totalCount: number;
    limit: number;
    offset: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
};
