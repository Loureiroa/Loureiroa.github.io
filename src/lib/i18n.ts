import { en } from '../content/en';
import { pt } from '../content/pt';
import type { Locale, SectionKey, SiteContent } from '../content/types';

export const locales: Locale[] = ['pt', 'en'];
export const sectionKeys: SectionKey[] = ['about', 'stack', 'projects', 'contact'];

const contentByLocale: Record<Locale, SiteContent> = { pt, en };

/** Path of each language version, relative to the site base. */
const localePaths: Record<Locale, string> = { pt: '/', en: '/en/' };

export function getContent(locale: Locale): SiteContent {
  return contentByLocale[locale];
}

/** Prefixes a site-relative path with the configured base (e.g. "/repo"). */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base}${clean}`;
}

export function localeHref(locale: Locale): string {
  return withBase(localePaths[locale]);
}

/** Absolute URL of a language version, for canonical and hreflang tags. */
export function localeUrl(locale: Locale, site: URL | undefined): string {
  return new URL(localeHref(locale), site).href;
}

export function otherLocale(locale: Locale): Locale {
  return locale === 'pt' ? 'en' : 'pt';
}

/** Maps each section key to its anchor id in the given language. */
export function sectionIds(locale: Locale): Record<SectionKey, string> {
  const { sections } = getContent(locale);
  return Object.fromEntries(sectionKeys.map((key) => [key, sections[key].id])) as Record<SectionKey, string>;
}
