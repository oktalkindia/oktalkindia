import { NextResponse } from "next/server";
import { resolveCategoryName } from "@/lib/constants";
import { decodeSlug } from "@/lib/slug";
import { getNewsByCategory } from "@/lib/repository";

interface Params {
  params: { cat: string };
}

export async function GET(_request: Request, context: Params) {
  try {
    const { cat } = context.params;
    const items = await getNewsByCategory(resolveCategoryName(decodeSlug(cat)));
    return NextResponse.json(items);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to load category news" }, { status: 500 });
  }
}
