import { NextResponse } from "next/server";
import { resolveCityName } from "@/lib/constants";
import { decodeSlug } from "@/lib/slug";
import { getNewsByCity } from "@/lib/repository";

interface Params {
  params: { city: string };
}

export async function GET(_request: Request, context: Params) {
  try {
    const { city } = context.params;
    const items = await getNewsByCity(resolveCityName(decodeSlug(city)));
    return NextResponse.json(items);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to load city news" }, { status: 500 });
  }
}
