import type { APIRoute, GetStaticPaths } from 'astro';
import { person } from '../../content/shared';
import type { Locale } from '../../content/types';
import { getContent, localeUrl, locales } from '../../lib/i18n';
import { renderOgImage } from '../../lib/og';

// Generates /og/pt.png and /og/en.png from the content files at build time.
export const getStaticPaths = (() => locales.map((locale) => ({ params: { locale } }))) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ params, site }) => {
  const locale = params.locale as Locale;
  const t = getContent(locale);
  const address = localeUrl(locale, site).replace(/^https?:\/\//, '').replace(/\/$/, '');
  const png = await renderOgImage({ name: person.name, title: t.person.jobTitle, kicker: `-- ${address}` });
  return new Response(png as BodyInit, { headers: { 'Content-Type': 'image/png' } });
};
