import { Suspense } from "react";
import { getPublishedPosts } from "@/lib/notion";
import Sidebar from "@/components/Sidebar";

async function getTopics(): Promise<string[]> {
  const posts = await getPublishedPosts();
  return Array.from(
    new Set(posts.map((p) => p.topic).filter(Boolean))
  ).sort();
}

function SidebarFallback({ topics }: { topics: string[] }) {
  return (
    <aside className="w-48 shrink-0 pt-10 pr-6">
      <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3 px-3">
        Topic
      </p>
      <nav className="flex flex-col gap-0.5">
        {["全部", ...topics].map((t) => (
          <span key={t} className="block px-3 py-1.5 rounded-md text-sm text-gray-500">
            {t}
          </span>
        ))}
      </nav>
    </aside>
  );
}

export default async function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const topics = await getTopics();

  return (
    <div className="max-w-6xl mx-auto px-6 flex min-h-[calc(100vh-57px)]">
      <Suspense fallback={<SidebarFallback topics={topics} />}>
        <Sidebar topics={topics} />
      </Suspense>
      <div className="flex-1 border-l border-gray-100 min-w-0">
        {children}
      </div>
    </div>
  );
}
