import sharp from "sharp";

// Sharing pictures (og:image, twitter:image) as JPEG at 1200x630, the format and shape every link preview shows.
// /og/assets/images/<file>.<webp|jpg|jpeg|png>.jpg reads the site's own picture at /assets/images/<file>.<ext>, crops it
// to 1200x630 around its most detailed area and returns a JPEG. The CDN keeps the result, so each picture is converted
// once.

export const runtime = "nodejs";

const ALLOWED = /^assets\/images\/[a-z0-9_\-/]+\.(webp|jpe?g|png)\.jpg$/i;

export async function GET(request: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const joined = (await params).path.join("/");
  if (!ALLOWED.test(joined) || joined.includes("..")) return new Response("Not found", { status: 404 });

  const source = await fetch(new URL(`/${joined.slice(0, -".jpg".length)}`, request.url));
  if (!source.ok) return new Response("Not found", { status: 404 });

  const jpeg = await sharp(Buffer.from(await source.arrayBuffer()))
    .resize(1200, 630, { fit: "cover", position: sharp.strategy.attention })
    .jpeg({ quality: 80, mozjpeg: true })
    .toBuffer();

  return new Response(new Uint8Array(jpeg), {
    headers: {
      "Content-Type": "image/jpeg",
      "Cache-Control": "public, max-age=31536000, s-maxage=31536000, immutable",
    },
  });
}
