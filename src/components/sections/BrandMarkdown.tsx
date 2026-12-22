"use client";

import * as React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Circle, Check } from "lucide-react";
import { useBrand, type Brand } from "@/components/brand-provider";

function renderWithFlatIcons(
  node: React.ReactNode,
  brand: Brand,
): React.ReactNode {
  if (brand === "legacy") return node;

  if (typeof node === "string") {
    const parts = node.split(/(🟢|🔵|🟣|✅)/);
    return parts.map((part, i) => {
      switch (part) {
        case "🟢":
          return (
            <Circle
              key={i}
              className="inline h-4 w-4 fill-green-500 text-green-500 align-[-0.125em]"
            />
          );
        case "🔵":
          return (
            <Circle
              key={i}
              className="inline h-4 w-4 fill-blue-500 text-blue-500 align-[-0.125em]"
            />
          );
        case "🟣":
          return (
            <Circle
              key={i}
              className="inline h-4 w-4 fill-purple-500 text-purple-500 align-[-0.125em]"
            />
          );
        case "✅":
          return (
            <Check
              key={i}
              className="inline h-4 w-4 text-primary align-[-0.125em]"
            />
          );
        default:
          return part;
      }
    });
  }

  if (Array.isArray(node)) {
    return node.map((child, i) => (
      <React.Fragment key={i}>
        {renderWithFlatIcons(child, brand)}
      </React.Fragment>
    ));
  }

  if (React.isValidElement(node)) {
    return React.cloneElement(
      node as React.ReactElement<{ children?: React.ReactNode }>,
      {
        children: renderWithFlatIcons(
          (node as React.ReactElement<{ children?: React.ReactNode }>).props
            .children,
          brand,
        ),
      },
    );
  }

  return node;
}

export function BrandMarkdown({ content }: { content: string }) {
  const { brand } = useBrand();

  const components = React.useMemo(
    () => ({
      h3: ({ children }: { children?: React.ReactNode }) => (
        <h3>{renderWithFlatIcons(children, brand)}</h3>
      ),
      h4: ({ children }: { children?: React.ReactNode }) => (
        <h4>{renderWithFlatIcons(children, brand)}</h4>
      ),
      li: ({ children }: { children?: React.ReactNode }) => (
        <li>{renderWithFlatIcons(children, brand)}</li>
      ),
      p: ({ children }: { children?: React.ReactNode }) => (
        <p>{renderWithFlatIcons(children, brand)}</p>
      ),
    }),
    [brand],
  );

  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
      {content}
    </ReactMarkdown>
  );
}
