export type Post = {
  id: string;
  title: string;
  slug: string;
  date: string;
  tags: string[];
  summary: string;
  status: "Draft" | "Published";
  topic: string;
};
