import { notFound } from "next/navigation";
import { getPostBySlug, getPublishedPosts } from "@/lib/notion";
import NotionBlocks from "@/components/NotionBlocks";

export const revalidate = 60;

export async function generateStaticParams() {
  const posts = await getPublishedPosts();
  return posts.filter((post) => post.slug).map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const result = await getPostBySlug(params.slug);
  if (!result) return {};
  return {
    title: result.post.title,
    description: result.post.summary,
  };
}

export default async function PostPage({ params }: { params: { slug: string } }) {
  const result = await getPostBySlug(params.slug);
  if (!result) notFound();

  const { post, blocks } = result;

  const formattedDate = new Date(post.date).toLocaleDateString("zh-TW", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <article className="pl-10 pt-10 pb-16">
      <header className="mb-10">
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-3">
          <time dateTime={post.date}>{formattedDate}</time>
          {post.tags.length > 0 && (
            <>
              <span>·</span>
              <div className="flex gap-1.5">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full text-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </>
          )}
        </div>
        <h1 className="text-3xl font-bold mb-3">{post.title}</h1>
        {post.summary && (
          <p className="text-gray-500 text-lg leading-relaxed">{post.summary}</p>
        )}
      </header>

      <hr className="mb-10 border-gray-200" />

      <NotionBlocks blocks={blocks} />

      <div className="mt-16 pt-8 border-t border-gray-100">
        <a href="/" className="text-sm text-gray-400 hover:text-gray-700 transition-colors">
          ← 返回文章列表
        </a>
      </div>
    </article>
  );
}
