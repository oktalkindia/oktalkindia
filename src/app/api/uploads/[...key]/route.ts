import { NextRequest, NextResponse } from "next/server";
import { getCloudflareEnv } from "@/lib/cloudflare";

async function getR2Bucket(): Promise<R2Bucket | null> {
  const env = getCloudflareEnv();
  return (env?.ASSETS_BUCKET as R2Bucket | undefined) || null;
}

interface Params {
  params: { key: string[] };
}

export async function GET(_request: NextRequest, context: Params) {
  const bucket = await getR2Bucket();
  if (!bucket) {
    return NextResponse.json({ error: "R2 bucket is not configured" }, { status: 500 });
  }

  const keyPath = context.params.key?.join("/");
  if (!keyPath) {
    return NextResponse.json({ error: "Invalid key" }, { status: 400 });
  }

  const object = await bucket.get(keyPath);
  if (!object || !object.body) {
    return NextResponse.json({ error: "File not found" }, { status: 404 });
  }

  const headers = new Headers();
  if (object.httpMetadata?.contentType) {
    headers.set("Content-Type", object.httpMetadata.contentType);
  }
  if (object.httpEtag) {
    headers.set("ETag", object.httpEtag);
  }
  if (typeof object.size === "number") {
    headers.set("Content-Length", String(object.size));
  }
  headers.set("Cache-Control", "public, max-age=31536000, immutable");

  return new NextResponse(object.body as BodyInit, { headers });
}
