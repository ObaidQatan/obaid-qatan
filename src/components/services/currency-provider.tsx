"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export type Currency = "USD" | "IDR";

const FALLBACK_RATE = 16300;
const CACHE_KEY = "usd-idr-rate";
const CACHE_TTL_MS = 24 * 60 * 60 * 1000;

interface CurrencyContextValue {
  currency: Currency;
  rate: number | null;
  setCurrency: (c: Currency) => void;
}

const CurrencyContext = createContext<CurrencyContextValue | null>(null);

function readCurrencyParam(): Currency {
  if (typeof window === "undefined") return "USD";
  const param = new URLSearchParams(window.location.search).get("c");
  return param === "IDR" ? "IDR" : "USD";
}

function applyParam(c: Currency) {
  const url = new URL(window.location.href);
  if (c === "IDR") url.searchParams.set("c", "IDR");
  else url.searchParams.delete("c");
  window.history.replaceState(null, "", url.toString());
}

async function loadRate(): Promise<number> {
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (raw) {
      const cached = JSON.parse(raw) as { rate: number; ts: number };
      if (
        typeof cached.rate === "number" &&
        Date.now() - cached.ts < CACHE_TTL_MS
      ) {
        return cached.rate;
      }
    }
  } catch {
    // ignore malformed cache
  }
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    let res: Response;
    try {
      res = await fetch("https://open.er-api.com/v6/latest/USD", {
        signal: controller.signal,
      });
    } finally {
      clearTimeout(timer);
    }
    if (!res.ok) throw new Error("rate fetch failed");
    const data = (await res.json()) as { rates?: { IDR?: number } };
    const rate = data.rates?.IDR;
    if (typeof rate !== "number" || !Number.isFinite(rate)) {
      throw new Error("rate missing");
    }
    try {
      window.localStorage.setItem(
        CACHE_KEY,
        JSON.stringify({ rate, ts: Date.now() })
      );
    } catch {
      // storage unavailable, still use the fresh rate
    }
    return rate;
  } catch {
    return FALLBACK_RATE;
  }
}

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState<Currency>("USD");
  const [rate, setRate] = useState<number | null>(null);

  useEffect(() => {
    setCurrencyState(readCurrencyParam());
  }, []);

  useEffect(() => {
    let cancelled = false;
    loadRate().then((r) => {
      if (!cancelled) setRate(r);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const setCurrency = useCallback((c: Currency) => {
    applyParam(c);
    setCurrencyState(c);
  }, []);

  return (
    <CurrencyContext.Provider value={{ currency, rate, setCurrency }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency(): CurrencyContextValue {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error("useCurrency must be used within CurrencyProvider");
  return ctx;
}
