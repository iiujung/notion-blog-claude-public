"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

export default function Sidebar({ topics }: { topics: string[] }) {
  const searchParams = useSearchParams();
  const activeTopic = searchParams.get("topic") ?? "";

  const itemClass = (topic: string) =>
    `block w-full text-left px-3 py-1.5 rounded-md text-sm transition-colors ${
      activeTopic === topic
        ? "bg-gray-100 text-gray-900 font-medium"
        : "text-gray-500 hover:text-gray-900 hover:bg-gray-50"
    }`;

  return (
    <aside className="w-48 shrink-0 pt-10 pr-6">
      <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3 px-3">
        Topic
      </p>
      <nav className="flex flex-col gap-0.5">
        <Link href="/" className={itemClass("")}>
          全部
        </Link>
        {topics.map((topic) => (
          <Link key={topic} href={`/?topic=${encodeURIComponent(topic)}`} className={itemClass(topic)}>
            {topic}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
