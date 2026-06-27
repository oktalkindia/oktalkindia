import { NextResponse } from "next/server";
import { getNewsBySlug } from "@/lib/repository";

interface Params {
  params: { slug: string };
}

export async function GET(_request: Request, context: Params) {
  try {
    const { slug } = context.params;
    const item = await getNewsBySlug(slug);

    if (!item) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    return NextResponse.json(item);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to load news item" }, { status: 500 });
  }
}
