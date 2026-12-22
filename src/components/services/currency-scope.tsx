"use client";

import React, { useEffect, useRef } from "react";
import { useCurrency } from "./currency-provider";

const PRICE_RE =
  /\$\s?(\d{1,3}(?:[.,]\d{3})*(?:[.,]\d{1,2})?)(?:\s*[\u2013\u2014-]\s*\$?\s?(\d{1,3}(?:[.,]\d{3})*(?:[.,]\d{1,2})?))?(\s*\+)?/g;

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

// Handles both "$1,800.50" (US format) and "$1.070,40" (Indonesian format).
// A separator followed by exactly 3 digits is a thousands separator;
// one followed by 1-2 digits is a decimal separator.
function parseAmount(s: string): number {
  const lastComma = s.lastIndexOf(",");
  const lastDot = s.lastIndexOf(".");
  const digitsAfter = (idx: number) => {
    if (idx < 0) return -1;
    let n = 0;
    while (idx + 1 + n < s.length && /\d/.test(s[idx + 1 + n])) n++;
    return n;
  };

  let thousandsSep = "";
  let decimalSep = "";
  if (lastComma >= 0 && lastDot >= 0) {
    // Both present: the rightmost separator with 3 digits after it is thousands.
    if (digitsAfter(lastDot) === 3 && digitsAfter(lastComma) !== 3) {
      thousandsSep = ".";
      decimalSep = ",";
    } else if (digitsAfter(lastComma) === 3 && digitsAfter(lastDot) !== 3) {
      thousandsSep = ",";
      decimalSep = ".";
    } else {
      // Ambiguous (e.g. "1,234.567"): prefer dot as decimal (US format).
      thousandsSep = ",";
      decimalSep = ".";
    }
  } else if (digitsAfter(lastComma) === 1 || digitsAfter(lastComma) === 2) {
    decimalSep = ",";
    thousandsSep = ".";
  } else {
    thousandsSep = ",";
    decimalSep = ".";
  }

  let out = "";
  for (const ch of s) {
    if (ch === thousandsSep) continue;
    out += ch === decimalSep ? "." : ch;
  }
  return Number(out);
}

function convertText(value: string, rate: number): string {
  return value
    .replace(PRICE_RE, (match, a: string, b?: string, plus?: string) => {
      const first = formatIdr(parseAmount(a) * rate);
      if (b) {
        return `${first}\u2013${formatIdr(parseAmount(b) * rate)}${plus ?? ""}`;
      }
      return `${first}${plus ?? ""}`;
    })
    .replace(AR_PRICE_RE, (match, a: string) => formatIdr(parseAmount(a) * rate));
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

    const applyIdr = () => {
      if (!rate) return;
      walk(root, (node) => {
        const el = node as TextNodeWithOriginal;
        if (typeof el.__currencyOriginal !== "string") {
          el.__currencyOriginal = node.nodeValue ?? "";
        }
        const next = convertText(el.__currencyOriginal, rate);
        if (next !== node.nodeValue) node.nodeValue = next;
      });
    };

    const restoreUsd = () => {
      walk(root, (node) => {
        const el = node as TextNodeWithOriginal;
        if (typeof el.__currencyOriginal === "string") {
          node.nodeValue = el.__currencyOriginal;
          delete el.__currencyOriginal;
        }
      });
    };

    if (currency === "IDR" && rate) {
      applyIdr();
      // React re-renders (e.g. brand toggle) recreate text nodes with the
      // original USD strings; observe and re-apply IDR conversion on changes.
      let applying = false;
      const observer = new MutationObserver(() => {
        if (applying) return;
        applying = true;
        applyIdr();
        applying = false;
      });
      observer.observe(root, {
        subtree: true,
        childList: true,
        characterData: true,
        characterDataOldValue: false,
      });
      return () => observer.disconnect();
    }
    restoreUsd();
  }, [currency, rate]);

  return (
    <div ref={rootRef} data-currency-scope="" className={className}>
      {children}
    </div>
  );
}
