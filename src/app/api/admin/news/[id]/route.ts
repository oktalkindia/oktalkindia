import { NextRequest, NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/auth";
import { deleteNews, updateNews } from "@/lib/repository";
import { slugify } from "@/lib/slug";
import { parseId, parseNewsPayload } from "@/lib/validation";

interface Params {
  params: { id: string };
}

export async function PUT(request: NextRequest, context: Params) {
  try {
    const ok = await isAdminRequest(request);
    if (!ok) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = context.params;
    const parsedId = parseId(id);
    const body = await request.json();
    const payload = parseNewsPayload(body);
    payload.slug = slugify(payload.slug || payload.title);

    const updated = await updateNews(parsedId, payload);
    if (!updated) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "News updated" });
  } catch (error) {
    if (error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ error: "Failed to update news" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, context: Params) {
  try {
    const ok = await isAdminRequest(request);
    if (!ok) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = context.params;
    const parsedId = parseId(id);
    const removed = await deleteNews(parsedId);

    if (!removed) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "News deleted" });
  } catch (error) {
    if (error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ error: "Failed to delete news" }, { status: 500 });
  }
}
