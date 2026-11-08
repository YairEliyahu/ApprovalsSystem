import { cookies } from "next/headers";
import { dictionary } from "@/i18n/dictionary";
import { direction, localeCookieName, parseLocale } from "@/i18n/locale";
import { getPrisma } from "@/lib/prisma";
import { openSharePdf } from "@/lib/share";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(_request: Request, { params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;

  try {
    const share = await openSharePdf(token);
    if (!share) return inactivePage();
    if ("empty" in share) {
      await getPrisma()
        .shareView.create({ data: { shareLinkId: share.id, action: "VIEW" } })
        .catch(() => undefined);
      return quietPage();
    }
    const bytes = share.bytes;
    await getPrisma()
      .shareView.create({ data: { shareLinkId: share.id, action: "DOWNLOAD_BUNDLE" } })
      .catch(() => undefined);
    return new Response(new Uint8Array(bytes), {
      headers: {
        "content-type": "application/pdf",
        "content-disposition": "inline; filename=\"permits.pdf\"",
        "cache-control": "private, no-store",
        "x-content-type-options": "nosniff",
      },
    });
  } catch {
    return inactivePage();
  }
}

async function quietPage() {
  const cookieStore = await cookies();
  const locale = parseLocale(cookieStore.get(localeCookieName)?.value);
  const copy = dictionary[locale];
  const html = `<!doctype html>
<html lang="${locale}" dir="${direction(locale)}">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${copy.shareFolderQuiet}</title>
<body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#eef2ff;color:#1f2937;font-family:sans-serif;padding:1.5rem">
<p style="max-width:28rem;font-size:1.25rem;line-height:1.6;text-align:center">${copy.shareFolderQuiet}</p>`;
  return new Response(html, {
    status: 200,
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": "private, no-store" },
  });
}

async function inactivePage() {
  const cookieStore = await cookies();
  const locale = parseLocale(cookieStore.get(localeCookieName)?.value);
  const copy = dictionary[locale];
  const html = `<!doctype html>
<html lang="${locale}" dir="${direction(locale)}">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${copy.shareInactive}</title>
<body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#eef2ff;color:#1f2937;font-family:sans-serif">
<p style="font-size:1.25rem">${copy.shareInactive}</p>`;
  return new Response(html, {
    status: 404,
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": "private, no-store" },
  });
}
