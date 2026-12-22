"use client";

import { useCurrency } from "./currency-provider";

export function CurrencyToggle() {
  const { currency, setCurrency } = useCurrency();

  return (
    <button
      type="button"
      onClick={() => setCurrency(currency === "USD" ? "IDR" : "USD")}
      className="text-sm font-medium text-primary underline underline-offset-4 hover:opacity-80 transition-opacity"
    >
      {currency === "USD"
        ? "Show prices in IDR instead"
        : "Show prices in USD instead"}
    </button>
  );
}
