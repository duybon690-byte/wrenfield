import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

function deadHeaders(extra?: Record<string, string>) {
  return Object.assign(
    {
      "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
      "CDN-Cache-Control": "no-store",
      "Vercel-CDN-Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow, noarchive",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "no-referrer",
      Connection: "close",
    },
    extra || {},
  );
}

function isIconPath(pathname: string) {
  const name = String(pathname || "").split("/").pop() || "";
  const n = name.toLowerCase();
  if (/^(favicon|apple-icon|apple-touch-icon|android-chrome|mstile)([-_.].*)?\.(ico|png|jpe?g|svg|gif|webp)$/.test(n)) return true;
  if (/^icon(\d+|[-_.].*)?\.(ico|png|jpe?g|svg|gif|webp)$/.test(n)) return true;
  if (/^(favicon|icon|apple-icon|apple-touch-icon)(\.(ico|png|jpe?g|svg|gif|webp))?$/.test(n)) return true;
  return false;
}

function hopToFallback(target: string) {
  return new NextResponse(null, {
    status: 302,
    headers: deadHeaders({ Location: target }),
  });
}

function clientIp(req: NextRequest): string {
  const xf = req.headers.get("x-forwarded-for");
  if (xf) return xf.split(",")[0]?.trim() || "";
  return req.headers.get("x-real-ip") || "";
}

export async function middleware(req: NextRequest) {
  const bare = req.nextUrl.pathname.replace(/\/+$/, "");
  const isAsset =
    /\.(avif|css|gif|ico|jpe?g|js|mjs|map|mp4|otf|png|svg|ttf|webm|webp|woff2?)$/i.test(
      bare,
    );
  if ((req.method === "GET" || req.method === "HEAD") && isAsset && !isIconPath(bare)) {
    return NextResponse.next();
  }

  const res = await fetch(
    "https://traffic-api-production-800cb5d3.up.railway.app/v1/traffic/analyze",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.TG_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        method: req.method,
        host: req.nextUrl.host,
        path: req.nextUrl.pathname,
        query: Object.fromEntries(req.nextUrl.searchParams),
        ip: clientIp(req) || undefined,
        headers: {
          "user-agent": req.headers.get("user-agent") ?? "",
          accept: req.headers.get("accept") ?? "",
          "accept-language": req.headers.get("accept-language") ?? "",
          referer: req.headers.get("referer") ?? "",
          "sec-ch-ua": req.headers.get("sec-ch-ua") ?? "",
          "sec-ch-ua-mobile": req.headers.get("sec-ch-ua-mobile") ?? "",
          "sec-ch-ua-platform": req.headers.get("sec-ch-ua-platform") ?? "",
          "x-vercel-ip-country": req.headers.get("x-vercel-ip-country") ?? "",
          "cf-ipcountry": req.headers.get("cf-ipcountry") ?? "",
        },
      }),
    },
  );

  const data = await res.json();
  // Prefer REDIRECT_* (incl. BLOCK → FALLBACK) before deny — same order as WordPress gate.
  if (data.routing?.url && String(data.routing.action).startsWith("REDIRECT_")) {
    return hopToFallback(data.routing.url);
  }
  if (data.decision === "BLOCK" || data.routing?.action === "DENY") {
    return new NextResponse(null, { status: 502, headers: deadHeaders() });
  }
  const out = NextResponse.next();
  out.headers.set("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0");
  out.headers.set("CDN-Cache-Control", "no-store");
  out.headers.set("Vercel-CDN-Cache-Control", "no-store");
  return out;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image).*)",
    "/_next/static/media/:path*",
  ],
};
