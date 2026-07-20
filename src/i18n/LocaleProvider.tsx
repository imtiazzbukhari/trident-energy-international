"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useTransition,
} from "react";
import { useRouter } from "next/navigation";
import {
  defaultLocale,
  isLocale,
  localeCookie,
  type Locale,
} from "./config";
import { getMessages, type Messages } from "./messages";

type LocaleContextValue = {
  locale: Locale;
  messages: Messages;
  setLocale: (locale: Locale) => void;
  t: Messages;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

function writeLocaleCookie(locale: Locale) {
  document.cookie = `${localeCookie}=${locale}; path=/; max-age=31536000; samesite=lax`;
}

export function LocaleProvider({
  initialLocale,
  children,
}: {
  initialLocale: Locale;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [locale, setLocaleState] = useState<Locale>(initialLocale);
  const [, startTransition] = useTransition();

  useEffect(() => {
    setLocaleState(initialLocale);
    document.documentElement.lang = initialLocale === "zh" ? "zh-CN" : "en";
  }, [initialLocale]);

  const setLocale = useCallback(
    (next: Locale) => {
      if (!isLocale(next) || next === locale) return;
      writeLocaleCookie(next);
      setLocaleState(next);
      document.documentElement.lang = next === "zh" ? "zh-CN" : "en";
      startTransition(() => {
        router.refresh();
      });
    },
    [locale, router]
  );

  const value = useMemo<LocaleContextValue>(() => {
    const messages = getMessages(locale);
    return { locale, messages, setLocale, t: messages };
  }, [locale, setLocale]);

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    return {
      locale: defaultLocale,
      messages: getMessages(defaultLocale),
      setLocale: () => undefined,
      t: getMessages(defaultLocale),
    } satisfies LocaleContextValue;
  }
  return ctx;
}
