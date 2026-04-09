import { Client } from "@notionhq/client";
import type {
  PageObjectResponse,
  BlockObjectResponse,
} from "@notionhq/client/build/src/api-endpoints";
import type { Post } from "@/types";

const notion = new Client({
  auth: process.env.NOTION_API_KEY,
});

const DATABASE_ID = process.env.NOTION_DATABASE_ID!;

function extractText(property: PageObjectResponse["properties"][string]): string {
  if (property.type === "title") {
    return property.title.map((t) => t.plain_text).join("");
  }
  if (property.type === "rich_text") {
    return property.rich_text.map((t) => t.plain_text).join("");
  }
  return "";
}

function extractDate(property: PageObjectResponse["properties"][string]): string {
  if (property.type === "date" && property.date) {
    return property.date.start;
  }
  return "";
}

function extractTags(property: PageObjectResponse["properties"][string]): string[] {
  if (property.type === "multi_select") {
    return property.multi_select.map((opt) => opt.name);
  }
  return [];
}

function extractSelect(property: PageObjectResponse["properties"][string]): string {
  if (property.type === "select" && property.select) {
    return property.select.name;
  }
  return "";
}

export async function getPublishedPosts(): Promise<Post[]> {
  const response = await notion.databases.query({
    database_id: DATABASE_ID,
    filter: {
      property: "status",
      select: {
        equals: "Published",
      },
    },
  });

  return response.results
    .filter((page): page is PageObjectResponse => "properties" in page)
    .map((page) => {
      const props = page.properties;
      return {
        id: page.id,
        title: extractText(props.title),
        slug: extractText(props.slug),
        date: extractDate(props.date),
        tags: extractTags(props.tags),
        summary: extractText(props.summary),
        status: extractSelect(props.status) as Post["status"],
        topic: extractSelect(props.topic),
      };
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getPostBySlug(slug: string): Promise<{ post: Post; blocks: BlockObjectResponse[] } | null> {
  const response = await notion.databases.query({
    database_id: DATABASE_ID,
    filter: {
      and: [
        { property: "slug", rich_text: { equals: slug } },
        { property: "status", select: { equals: "Published" } },
      ],
    },
  });

  const page = response.results.find(
    (p): p is PageObjectResponse => "properties" in p
  );
  if (!page) return null;

  const props = page.properties;
  const post: Post = {
    id: page.id,
    title: extractText(props.title),
    slug: extractText(props.slug),
    date: extractDate(props.date),
    tags: extractTags(props.tags),
    summary: extractText(props.summary),
    status: extractSelect(props.status) as Post["status"],
    topic: extractSelect(props.topic),
  };

  const blocksResponse = await notion.blocks.children.list({
    block_id: page.id,
    page_size: 100,
  });

  const blocks = blocksResponse.results.filter(
    (b): b is BlockObjectResponse => "type" in b
  );

  return { post, blocks };
}
