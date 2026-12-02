import { defaultBlogLang, type BlogLanguage } from './blogI18n';

/** Posts per listing page. */
export const BLOG_PAGE_SIZE = 10;

export function getPageCount(total: number, pageSize: number = BLOG_PAGE_SIZE) {
  return Math.max(1, Math.ceil(total / pageSize));
}

/** Normalize a `[page]` route param: only 2+ is generated, pages 1 live on the base URL. */
export function parsePageParam(param?: string) {
  const value = Number.parseInt(param ?? '', 10);
  return Number.isFinite(value) && value > 1 ? value : 1;
}

/** Page 1 keeps the short URL, later pages live under `/page/N/`. */
export function getBlogListPath(lang: BlogLanguage = defaultBlogLang, page = 1) {
  const base = lang === defaultBlogLang ? '/blog/' : `/${lang}/blog/`;
  return page <= 1 ? base : `${base}page/${page}/`;
}

export function getBlogCategoryPath(
  category: string,
  lang: BlogLanguage = defaultBlogLang,
  page = 1
) {
  const base = lang === defaultBlogLang
    ? `/blog/category/${category}/`
    : `/${lang}/blog/category/${category}/`;
  return page <= 1 ? base : `${base}page/${page}/`;
}

/** Build the `[page]` static paths for pages 2..N. */
export function getPaginationStaticPaths(total: number, pageSize: number = BLOG_PAGE_SIZE) {
  const lastPage = getPageCount(total, pageSize);
  return Array.from({ length: lastPage - 1 }, (_, index) => ({
    params: { page: String(index + 2) }
  }));
}

export function paginateItems<T>(items: T[], page: number, pageSize: number = BLOG_PAGE_SIZE) {
  const lastPage = getPageCount(items.length, pageSize);
  const currentPage = Math.min(Math.max(page, 1), lastPage);
  const start = (currentPage - 1) * pageSize;
  return {
    items: items.slice(start, start + pageSize),
    currentPage,
    lastPage,
    total: items.length
  };
}

export type PageToken = number | 'gap';

/**
 * Page numbers to render, collapsing long ranges into `gap` markers.
 * e.g. 1 … 4 5 6 … 12
 */
export function getPageTokens(current: number, last: number): PageToken[] {
  if (last <= 7) {
    return Array.from({ length: last }, (_, index) => index + 1);
  }

  // Keep the window anchored to the ends so the first/last run stays readable.
  let windowStart: number;
  let windowEnd: number;
  if (current <= 4) {
    windowStart = 1;
    windowEnd = 5;
  } else if (current >= last - 3) {
    windowStart = last - 4;
    windowEnd = last;
  } else {
    windowStart = current - 1;
    windowEnd = current + 1;
  }

  const tokens: PageToken[] = [];
  if (windowStart > 1) {
    tokens.push(1);
    if (windowStart > 2) tokens.push('gap');
  }
  for (let page = windowStart; page <= windowEnd; page += 1) {
    tokens.push(page);
  }
  if (windowEnd < last) {
    if (windowEnd < last - 1) tokens.push('gap');
    tokens.push(last);
  }

  return tokens;
}
