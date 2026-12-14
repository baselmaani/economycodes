import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";

import { routing } from "./i18n/routing";

const intlMiddleware = createMiddleware(routing);

/**
 * Public URLs are lowercase. Vercel serves /TJANSTER as /tjanster (a 200
 * with the lowercase canonical), so an uppercase link would be a crawlable
 * duplicate; send it to the one URL instead. Only ASCII letters are folded:
 * Arabic slugs have no case, and percent-encoding stays as it is.
 */
export default function proxy(request: NextRequest) {
  // The pathname arrives percent-encoded, and the hex digits of an encoded
  // Arabic slug (%D8%A7…) are uppercase letters too: test the decoded path.
  const decoded = safeDecode(request.nextUrl.pathname);
  if (/[A-Z]/.test(decoded)) {
    const url = request.nextUrl.clone();
    url.pathname = decoded.replace(/[A-Z]+/g, (s) => s.toLowerCase());
    return NextResponse.redirect(url, 308);
  }
  return intlMiddleware(request);
}

function safeDecode(pathname: string): string {
  try {
    return decodeURIComponent(pathname);
  } catch {
    return pathname;
  }
}

export const config = {
  // /admin has its own root layout and is not localized.
  matcher: ["/((?!api|admin|_next|_vercel|.*\\..*).*)"],
};
