import { createHmac, timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import { SANITY_CACHE_TAG } from "@/lib/sanity";

/** Signatures older than this are refused, so a captured request can't be replayed. */
const MAX_AGE_MS = 5 * 60 * 1000;

/**
 * Checks the `sanity-webhook-signature` header, which looks like
 * `t=<timestamp>,v1=<base64url HMAC-SHA256 of "<timestamp>.<body>">`.
 */
function isValidSignature(header: string | null, body: string, secret: string) {
  if (!header) return false;

  const parts = Object.fromEntries(
    header.split(",").map((part) => {
      const [key, ...rest] = part.trim().split("=");
      return [key, rest.join("=")];
    }),
  );
  const timestamp = Number(parts.t);
  const signature = parts.v1;
  if (!timestamp || !signature) return false;
  if (Math.abs(Date.now() - timestamp) > MAX_AGE_MS) return false;

  const expected = createHmac("sha256", secret)
    .update(`${timestamp}.${body}`)
    .digest("base64url");

  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

/** Called by a Sanity webhook on every publish, so the site shows the change at once. */
export async function POST(request: Request) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) {
    return Response.json(
      { message: "SANITY_REVALIDATE_SECRET is not set" },
      { status: 500 },
    );
  }

  const body = await request.text();
  const signature = request.headers.get("sanity-webhook-signature");
  if (!isValidSignature(signature, body, secret)) {
    return Response.json({ message: "Invalid signature" }, { status: 401 });
  }

  // expire: 0 drops the cached data now, so the next visitor gets fresh
  // content instead of one last stale copy.
  revalidateTag(SANITY_CACHE_TAG, { expire: 0 });

  return Response.json({ revalidated: true, now: Date.now() });
}
