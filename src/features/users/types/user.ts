/** Current user returned by `getMe` / `useMe` (JSON-safe dates). */
export type User = {
  id: string;
  username: string;
  email: string;
  createdAt: string;
  updatedAt: string;
};
