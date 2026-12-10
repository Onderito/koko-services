// Markdown twins, as in Claude's docs: every page is also readable as Markdown at its address + ".md"
// (/our-services/transfers.md, /blog/<slug>.md; /index.md for the home page); the page path travels in the URL
// (/api/md/<page>) so nothing depends on query strings. The Markdown twin of a blog article taken off the site
// (data/removed-posts.ts) redirects to its new page's twin (the article pages themselves redirect in next.config.ts).
//
// There is no redirect by browser language: English pages show French-language browsers a link to the French page
// instead (app/layout/french-suggestion.tsx).

import { NextResponse, type NextRequest } from "next/server";
import { MOVED_POSTS } from "./app/data/removed-posts";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const post = /^\/blog\/([a-z0-9-]+)\.md$/.exec(pathname);
  if (post && MOVED_POSTS[post[1]]) return NextResponse.redirect(new URL(`${MOVED_POSTS[post[1]]}.md`, req.url), 301);
  if (!pathname.endsWith(".md")) return NextResponse.next();
  const page = pathname === "/index.md" ? "" : pathname.slice(0, -3);
  const url = req.nextUrl.clone();
  url.pathname = `/api/md${page}`;
  url.search = "";
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/((?!_next/|api/).*\\.md)"],
};
