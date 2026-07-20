import type { Locale } from "./config";
import zhDict from "./page-dict.zh.json";

const dict = zhDict as Record<string, string>;

function translateString(value: string, locale: Locale): string {
  if (locale !== "zh") return value;
  return dict[value] ?? value;
}

export function localizeValue<T>(value: T, locale: Locale): T {
  if (locale === "en" || value == null) return value;
  if (typeof value === "string") {
    return translateString(value, locale) as T;
  }
  if (Array.isArray(value)) {
    return value.map((item) => localizeValue(item, locale)) as T;
  }
  if (typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [key, nested] of Object.entries(value as Record<string, unknown>)) {
      // Keep technical keys / paths / images untouched when they look like urls
      if (
        typeof nested === "string" &&
        (nested.startsWith("/") || nested.startsWith("http"))
      ) {
        out[key] = nested;
      } else {
        out[key] = localizeValue(nested, locale);
      }
    }
    return out as T;
  }
  return value;
}
