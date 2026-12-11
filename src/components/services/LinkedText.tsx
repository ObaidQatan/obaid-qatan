"use client";

const linkPattern = /\[([^\]]+)\]\(([^)]+)\)/g;

/**
 * Renders text that may contain markdown-style links
 * `[label](/pricing/some-service)` as real links with the locale prefix.
 */
export function LinkedText({
  text,
  locale,
}: {
  text: string;
  locale: "en" | "ar" | "id";
}) {
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let key = 0;

  for (const match of text.matchAll(linkPattern)) {
    const index = match.index ?? 0;
    if (index > lastIndex) {
      parts.push(text.slice(lastIndex, index));
    }
    parts.push(
      <a
        key={key++}
        href={`/${locale}${match[2]}`}
        className="text-primary underline underline-offset-4 hover:opacity-80 transition-opacity"
      >
        {match[1]}
      </a>,
    );
    lastIndex = index + match[0].length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return <>{parts}</>;
}
