"use client";

import React, { useEffect, useRef } from "react";
import { useCurrency } from "./currency-provider";

const PRICE_RE =
  /\$\s?(\d{1,3}(?:,\d{3})*(?:\.\d{1,2})?)(?:\s*[\u2013\u2014-]\s*\$?\s?(\d{1,3}(?:,\d{3})*(?:\.\d{1,2})?))?(\s*\+)?/g;

const AR_PRICE_RE =
  /(\d{1,3}(?:,\d{3})*(?:\.\d{1,2})?)\s+دولارًا?/g;

const ORIGINAL_KEY = "__currencyOriginal";

interface TextNodeWithOriginal extends Text {
  __currencyOriginal?: string;
}

function formatIdr(n: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(n);
}

function convertText(value: string, rate: number): string {
  return value
    .replace(PRICE_RE, (match, a: string, b?: string, plus?: string) => {
      const first = formatIdr(Number(a.replace(/,/g, "")) * rate);
      if (b) {
        return `${first}\u2013${formatIdr(Number(b.replace(/,/g, "")) * rate)}${plus ?? ""}`;
      }
      return `${first}${plus ?? ""}`;
    })
    .replace(AR_PRICE_RE, (match, a: string) =>
      formatIdr(Number(a.replace(/,/g, "")) * rate)
    );
}

function walk(root: HTMLElement, visit: (node: Text) => void) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent) return NodeFilter.FILTER_REJECT;
      const tag = parent.tagName;
      if (tag === "SCRIPT" || tag === "STYLE" || tag === "NOSCRIPT") {
        return NodeFilter.FILTER_REJECT;
      }
      return NodeFilter.FILTER_ACCEPT;
    },
  });
  const nodes: Text[] = [];
  let node = walker.nextNode();
  while (node) {
    nodes.push(node as Text);
    node = walker.nextNode();
  }
  for (const n of nodes) visit(n);
}

export function CurrencyScope({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { currency, rate } = useCurrency();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    if (currency === "IDR" && rate) {
      walk(root, (node) => {
        const el = node as TextNodeWithOriginal;
        if (typeof el.__currencyOriginal !== "string") {
          el.__currencyOriginal = node.nodeValue ?? "";
        }
        const next = convertText(el.__currencyOriginal, rate);
        if (next !== node.nodeValue) node.nodeValue = next;
      });
    } else {
      walk(root, (node) => {
        const el = node as TextNodeWithOriginal;
        if (typeof el.__currencyOriginal === "string") {
          node.nodeValue = el.__currencyOriginal;
          delete el.__currencyOriginal;
        }
      });
    }
  }, [currency, rate]);

  return (
    <div ref={rootRef} data-currency-scope="" className={className}>
      {children}
    </div>
  );
}
