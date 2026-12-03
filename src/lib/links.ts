import { person, profiles } from '../content/shared';
import { filled, isPlaceholder } from './placeholder';

export interface ProfileLink {
  name: string;
  icon: string;
  /** Real URL, or the placeholder text in development. */
  href: string;
  /** Short form of the URL shown next to the name, e.g. "github.com/Loureiroa". */
  handle: string;
  placeholder: boolean;
}

export function mailto(subject: string): string {
  return `mailto:${person.email}?subject=${encodeURIComponent(subject)}`;
}

function shortUrl(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
}

/** Social profiles with unfilled placeholders removed (production) or flagged (development). */
export function profileLinks(): ProfileLink[] {
  return profiles.flatMap(({ name, icon, url }) => {
    const href = filled(url);
    if (!href) return [];
    const placeholder = isPlaceholder(href);
    return [{ name, icon, href, handle: placeholder ? href : shortUrl(href), placeholder }];
  });
}
