import { renderEditorialMarkdown } from "@/lib/markdown";

export function EditorialProse({ content }: { content: string }) {
  const html = renderEditorialMarkdown(content);
  return (
    <div
      className="editorial-prose"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
