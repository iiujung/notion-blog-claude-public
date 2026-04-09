import type { Post } from "@/types";

export default function PostCard({ post }: { post: Post }) {
  const formattedDate = new Date(post.date).toLocaleDateString("zh-TW", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const inner = (
    <>
      <div className="flex items-center gap-2 text-sm text-gray-400 mb-2">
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
      <h2 className="text-xl font-semibold mb-2 transition-colors">
        {post.title}
      </h2>
      {post.summary && (
        <p className="text-gray-500 text-sm leading-relaxed">{post.summary}</p>
      )}
    </>
  );

  if (post.slug) {
    return (
      <a
        href={`/posts/${post.slug}`}
        className="block py-8 border-b border-gray-100 last:border-0 group hover:bg-gray-50 -mx-4 px-4 rounded-md transition-colors"
      >
        {inner}
      </a>
    );
  }

  return (
    <article className="py-8 border-b border-gray-100 last:border-0 text-gray-400">
      {inner}
    </article>
  );
}
