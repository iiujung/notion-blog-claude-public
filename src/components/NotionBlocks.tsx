import type { BlockObjectResponse } from "@notionhq/client/build/src/api-endpoints";

type RichText = {
  plain_text: string;
  href: string | null;
  annotations: {
    bold: boolean;
    italic: boolean;
    strikethrough: boolean;
    underline: boolean;
    code: boolean;
  };
};

function renderRichText(richTexts: RichText[]) {
  return richTexts.map((text, i) => {
    let node: React.ReactNode = text.plain_text;
    const { bold, italic, strikethrough, underline, code } = text.annotations;

    if (code) node = <code key={i} className="bg-gray-100 text-pink-600 px-1 py-0.5 rounded text-sm font-mono">{node}</code>;
    if (bold) node = <strong key={i}>{node}</strong>;
    if (italic) node = <em key={i}>{node}</em>;
    if (strikethrough) node = <s key={i}>{node}</s>;
    if (underline) node = <u key={i}>{node}</u>;
    if (text.href) node = <a key={i} href={text.href} className="text-blue-600 underline" target="_blank" rel="noopener noreferrer">{node}</a>;

    return <span key={i}>{node}</span>;
  });
}

function Block({ block }: { block: BlockObjectResponse }) {
  switch (block.type) {
    case "paragraph":
      return (
        <p className="mb-4 leading-relaxed text-gray-700">
          {renderRichText(block.paragraph.rich_text as RichText[])}
        </p>
      );
    case "heading_1":
      return (
        <h1 className="text-3xl font-bold mt-10 mb-4">
          {renderRichText(block.heading_1.rich_text as RichText[])}
        </h1>
      );
    case "heading_2":
      return (
        <h2 className="text-2xl font-semibold mt-8 mb-3">
          {renderRichText(block.heading_2.rich_text as RichText[])}
        </h2>
      );
    case "heading_3":
      return (
        <h3 className="text-xl font-semibold mt-6 mb-2">
          {renderRichText(block.heading_3.rich_text as RichText[])}
        </h3>
      );
    case "bulleted_list_item":
      return (
        <li className="ml-5 mb-1 list-disc text-gray-700">
          {renderRichText(block.bulleted_list_item.rich_text as RichText[])}
        </li>
      );
    case "numbered_list_item":
      return (
        <li className="ml-5 mb-1 list-decimal text-gray-700">
          {renderRichText(block.numbered_list_item.rich_text as RichText[])}
        </li>
      );
    case "code":
      return (
        <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 mb-4 overflow-x-auto text-sm">
          <code>{block.code.rich_text.map((t) => t.plain_text).join("")}</code>
        </pre>
      );
    case "quote":
      return (
        <blockquote className="border-l-4 border-gray-300 pl-4 mb-4 text-gray-500 italic">
          {renderRichText(block.quote.rich_text as RichText[])}
        </blockquote>
      );
    case "divider":
      return <hr className="my-8 border-gray-200" />;
    case "image": {
      const url =
        block.image.type === "external"
          ? block.image.external.url
          : block.image.file.url;
      const caption = block.image.caption?.map((t) => t.plain_text).join("") ?? "";
      return (
        <figure className="mb-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={url} alt={caption} className="rounded-lg max-h-[512px] w-auto" />
          {caption && <figcaption className="text-center text-sm text-gray-400 mt-2">{caption}</figcaption>}
        </figure>
      );
    }
    default:
      return null;
  }
}

export default function NotionBlocks({ blocks }: { blocks: BlockObjectResponse[] }) {
  return (
    <div>
      {blocks.map((block) => (
        <Block key={block.id} block={block} />
      ))}
    </div>
  );
}
