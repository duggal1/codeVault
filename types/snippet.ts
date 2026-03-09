export type Snippet = {
  id: string;
  title: string;
  code: string;
  language: string;
  updatedAt: number;
  searchName?: string;
  embedding?: number[];
};
