import { NextRequest, NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/auth";
import { createNews, getAdminNews } from "@/lib/repository";
import { slugify } from "@/lib/slug";
import { parseNewsPayload } from "@/lib/validation";

export async function GET(request: NextRequest) {
  try {
    const ok = await isAdminRequest(request);
    if (!ok) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const search = request.nextUrl.searchParams.get("q") || undefined;
    const items = await getAdminNews(search);
    return NextResponse.json(items);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to load admin news" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const ok = await isAdminRequest(request);
    if (!ok) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const payload = parseNewsPayload(body);
    payload.slug = slugify(payload.slug || payload.title);

    const id = await createNews(payload);
    return NextResponse.json({ id, message: "News created" }, { status: 201 });
  } catch (error) {
    if (error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    return NextResponse.json({ error: "Failed to create news" }, { status: 500 });
  }
}
