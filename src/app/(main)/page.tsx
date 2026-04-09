import { Suspense } from "react";
import { getPublishedPosts } from "@/lib/notion";
import PostCard from "@/components/PostCard";
import PostFilters from "@/components/PostFilters";

export const revalidate = 60;

export default async function HomePage({
  searchParams,
}: {
  searchParams: { topic?: string; tag?: string; search?: string };
}) {
  const allPosts = await getPublishedPosts();
  const activeTopic = searchParams.topic ?? "";
  const activeTag = searchParams.tag ?? "";
  const searchQuery = searchParams.search ?? "";

  const topicPosts = activeTopic
    ? allPosts.filter((p) => p.topic === activeTopic)
    : allPosts;

  const topicTags = Array.from(
    new Set(topicPosts.flatMap((p) => p.tags))
  ).sort();

  let posts = topicPosts;
  if (activeTag) posts = posts.filter((p) => p.tags.includes(activeTag));
  if (searchQuery)
    posts = posts.filter((p) =>
      p.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

  return (
    <main className="pl-10 pt-10 pb-16">
      <div className="flex items-baseline gap-3 mb-4">
        <h1 className="text-xl font-semibold">{activeTopic || "全部文章"}</h1>
        <span className="text-sm text-gray-400">{posts.length} 篇</span>
      </div>

      <Suspense>
        <PostFilters tags={topicTags} />
      </Suspense>

      {posts.length === 0 ? (
        <p className="text-gray-400 text-sm">此分類尚無文章。</p>
      ) : (
        posts.map((post) => <PostCard key={post.id} post={post} />)
      )}
    </main>
  );
}
