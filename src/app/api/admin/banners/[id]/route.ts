import { NextRequest, NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/auth";
import { deleteBanner, updateBanner } from "@/lib/repository";
import { parseBannerPayload, parseId } from "@/lib/validation";

interface Params {
  params: { id: string };
}

export async function PUT(request: NextRequest, context: Params) {
  try {
    const ok = await isAdminRequest(request);
    if (!ok) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const parsedId = parseId(context.params.id);
    const body = await request.json();
    const payload = parseBannerPayload(body);
    const updated = await updateBanner(parsedId, payload);

    if (!updated) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Banner updated" });
  } catch (error) {
    if (error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ error: "Failed to update banner" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, context: Params) {
  try {
    const ok = await isAdminRequest(request);
    if (!ok) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const parsedId = parseId(context.params.id);
    const removed = await deleteBanner(parsedId);

    if (!removed) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Banner deleted" });
  } catch (error) {
    if (error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ error: "Failed to delete banner" }, { status: 500 });
  }
}
