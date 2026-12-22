"use client";

import { useTranslations } from "next-intl";
import { useCurrency } from "./currency-provider";

export function CurrencyToggle() {
  const t = useTranslations("common");
  const { currency, setCurrency } = useCurrency();

  return (
    <button
      type="button"
      onClick={() => setCurrency(currency === "USD" ? "IDR" : "USD")}
      className="text-sm font-medium text-primary underline underline-offset-4 hover:opacity-80 transition-opacity"
    >
      {currency === "USD" ? t("showPricesIdr") : t("showPricesUsd")}
    </button>
  );
}
