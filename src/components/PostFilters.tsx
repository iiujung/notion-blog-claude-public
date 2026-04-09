"use client";
import { useSearchParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";

export default function PostFilters({ tags }: { tags: string[] }) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const activeTag = searchParams.get("tag") ?? "";
  const [search, setSearch] = useState(searchParams.get("search") ?? "");

  useEffect(() => {
    setSearch(searchParams.get("search") ?? "");
  }, [searchParams]);

  const updateParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    router.replace(`?${params.toString()}`);
  };

  if (tags.length === 0) return null;

  return (
    <div className="mb-0">
      <div className="flex items-center gap-4 py-3">
        {/* 左：tags 水平捲動 */}
        <div className="flex-1 overflow-x-auto min-w-0 scrollbar-hide">
          <div className="flex gap-1.5 w-max">
            {tags.map((tag) => (
              <button
                key={tag}
                onClick={() => updateParam("tag", activeTag === tag ? "" : tag)}
                className={`px-2.5 py-1 rounded-full text-xs whitespace-nowrap transition-colors ${
                  activeTag === tag
                    ? "bg-gray-800 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* 分隔 */}
        <div className="w-px h-5 bg-gray-200 shrink-0" />

        {/* 右：搜尋輸入框 */}
        <input
          type="text"
          placeholder="搜尋標題..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            updateParam("search", e.target.value);
          }}
          className="w-48 shrink-0 px-3 py-1 text-sm border border-gray-200 rounded-md focus:outline-none focus:border-gray-400 placeholder:text-gray-300"
        />
      </div>

      {/* 與列表之間的分隔線 */}
      <hr className="border-gray-100" />
    </div>
  );
}
