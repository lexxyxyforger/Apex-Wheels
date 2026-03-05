"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import translations, { Locale } from "@/app/i18n/translations";

export type Currency = "USD" | "IDR" | "EUR" | "MYR";

interface CurrencyConfig {
  symbol: string;
  rate: number;
  locale: string;
  decimals: number;
}

const currencyConfigs: Record<Currency, CurrencyConfig> = {
  USD: { symbol: "$", rate: 1, locale: "en-US", decimals: 0 },
  IDR: { symbol: "Rp", rate: 16250, locale: "id-ID", decimals: 0 },
  EUR: { symbol: "€", rate: 0.92, locale: "de-DE", decimals: 0 },
  MYR: { symbol: "RM", rate: 4.47, locale: "ms-MY", decimals: 0 },
};

interface SettingsContextType {
  theme: "light" | "dark";
  locale: Locale;
  currency: Currency;
  setTheme: (t: "light" | "dark") => void;
  setLocale: (l: Locale) => void;
  setCurrency: (c: Currency) => void;
  t: (key: string) => string;
  formatPrice: (priceUSD: string) => string;
}

const SettingsContext = createContext<SettingsContextType>({
  theme: "light",
  locale: "en",
  currency: "USD",
  setTheme: () => {},
  setLocale: () => {},
  setCurrency: () => {},
  t: (k) => k,
  formatPrice: (p) => p,
});

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<"light" | "dark">(() => {
    if (typeof window === "undefined") return "light";
    const saved = localStorage.getItem("apex-theme") as "light" | "dark" | null;
    return saved ?? "light";
  });
  const [locale, setLocaleState] = useState<Locale>(() => {
    if (typeof window === "undefined") return "en";
    const saved = localStorage.getItem("apex-locale") as Locale | null;
    return saved ?? "en";
  });
  const [currency, setCurrencyState] = useState<Currency>(() => {
    if (typeof window === "undefined") return "USD";
    const saved = localStorage.getItem("apex-currency") as Currency | null;
    return saved ?? "USD";
  });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("apex-theme", theme);
  }, [theme, mounted]);

  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem("apex-locale", locale);
  }, [locale, mounted]);

  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem("apex-currency", currency);
  }, [currency, mounted]);

  const setTheme = (t: "light" | "dark") => setThemeState(t);
  const setLocale = (l: Locale) => setLocaleState(l);
  const setCurrency = (c: Currency) => setCurrencyState(c);

  const t = (key: string): string => {
    return translations[locale]?.[key] ?? translations["en"]?.[key] ?? key;
  };

  const formatPrice = (priceUSD: string): string => {
    // Parse USD price string like "$223,800" to number
    const numericPrice = parseFloat(priceUSD.replace(/[$,]/g, ""));
    if (isNaN(numericPrice)) return priceUSD;
    
    const config = currencyConfigs[currency];
    const convertedPrice = numericPrice * config.rate;
    
    // Format with locale
    const formatted = new Intl.NumberFormat(config.locale, {
      minimumFractionDigits: config.decimals,
      maximumFractionDigits: config.decimals,
    }).format(Math.round(convertedPrice));
    
    // Return with symbol
    if (currency === "EUR") {
      return `${formatted} ${config.symbol}`;
    }
    return `${config.symbol}${formatted}`;
  };

  return (
    <SettingsContext.Provider value={{ theme, locale, currency, setTheme, setLocale, setCurrency, t, formatPrice }}>
      <div style={{ visibility: mounted ? "visible" : "hidden" }}>
        {children}
      </div>
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  return useContext(SettingsContext);
}
