import { NextResponse } from "next/server";
import { getPublishedNews } from "@/lib/repository";

export async function GET() {
  try {
    const news = await getPublishedNews(100);
    return NextResponse.json(news);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to load news" }, { status: 500 });
  }
}
