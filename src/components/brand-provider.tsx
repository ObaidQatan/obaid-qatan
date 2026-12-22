"use client";

import * as React from "react";
import {
  ThemeProvider as NextThemesProvider,
  useTheme,
} from "next-themes";

export type Brand = "default" | "legacy";

const BRAND_STORAGE_KEY = "obaid-qatan:brand";
const BRAND_THEME_PREFS_KEY = "obaid-qatan:brand-theme-prefs";

export const BRAND_DEFAULTS: Record<Brand, string> = {
  default: "dark",
  legacy: "system",
};

export const BRAND_AVATARS: Record<Brand, string> = {
  default:
    "https://lh3.googleusercontent.com/a/ACg8ocL2ufiuy9e3PMbOWlvMa5wyTxpxOKtn6VBdMe_WS2dOvp-mMs8w=s2048-c-no",
  legacy: "https://avatars.githubusercontent.com/u/75757127?v=4",
};

interface BrandContextValue {
  brand: Brand;
  setBrand: (brand: Brand) => void;
}

const BrandContext = React.createContext<BrandContextValue | null>(null);

export function useBrand() {
  const context = React.useContext(BrandContext);
  if (!context) {
    throw new Error("useBrand must be used within a BrandProvider");
  }
  return context;
}

function BrandThemeSync() {
  const { theme, setTheme } = useTheme();
  const { brand } = useBrand();
  const prevBrand = React.useRef<Brand>(brand);
  const initialized = React.useRef(false);

  React.useEffect(() => {
    const prefs = JSON.parse(
      localStorage.getItem(BRAND_THEME_PREFS_KEY) || "{}"
    );

    if (!initialized.current) {
      // On first mount, align the theme with the active brand's preference.
      const expectedTheme = prefs[brand] || BRAND_DEFAULTS[brand];
      if (theme && theme !== expectedTheme) {
        setTheme(expectedTheme);
      }
      initialized.current = true;
      prevBrand.current = brand;
      return;
    }

    if (prevBrand.current !== brand) {
      // Persist the outgoing brand's theme, then apply the incoming brand's.
      if (theme) {
        prefs[prevBrand.current] = theme;
      }
      localStorage.setItem(BRAND_THEME_PREFS_KEY, JSON.stringify(prefs));

      const newTheme = prefs[brand] || BRAND_DEFAULTS[brand];
      setTheme(newTheme);
      prevBrand.current = brand;
    }
  }, [brand, setTheme, theme]);

  return null;
}

export function BrandProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [brand, setBrandState] = React.useState<Brand>("default");

  React.useEffect(() => {
    const stored = localStorage.getItem(BRAND_STORAGE_KEY) as Brand | null;
    const initialBrand = stored === "legacy" ? "legacy" : "default";
    setBrandState(initialBrand);
    document.documentElement.dataset.brand = initialBrand;
  }, []);

  const setBrand = React.useCallback((newBrand: Brand) => {
    if (newBrand === brand) return;
    localStorage.setItem(BRAND_STORAGE_KEY, newBrand);
    document.documentElement.dataset.brand = newBrand;
    setBrandState(newBrand);
  }, [brand]);

  return (
    <BrandContext.Provider value={{ brand, setBrand }}>
      <NextThemesProvider attribute="class" defaultTheme="dark" enableSystem>
        <BrandThemeSync />
        {children}
      </NextThemesProvider>
    </BrandContext.Provider>
  );
}
