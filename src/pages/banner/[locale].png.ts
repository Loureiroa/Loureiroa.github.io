import type { APIRoute, GetStaticPaths } from 'astro';
import { person } from '../../content/shared';
import type { Locale } from '../../content/types';
import { renderBanner } from '../../lib/banner';
import { getContent, locales } from '../../lib/i18n';

// Generates /banner/pt.png and /banner/en.png, the covers used in the GitHub
// profile README, from the content files at build time.
export const getStaticPaths = (() => locales.map((locale) => ({ params: { locale } }))) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ params }) => {
  const locale = params.locale as Locale;
  const t = getContent(locale);
  const png = await renderBanner({
    name: person.name,
    role: `${t.person.jobTitle} · ${person.company}`,
    detail: t.banner.study,
  });
  return new Response(png as BodyInit, { headers: { 'Content-Type': 'image/png' } });
};
