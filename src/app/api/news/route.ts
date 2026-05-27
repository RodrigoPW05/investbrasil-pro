import { NextResponse } from "next/server";
import { fetchMarketNews } from "@/services/market-api";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category") ?? "todos";
  const news = await fetchMarketNews(category);

  return NextResponse.json(
    {
      category,
      updatedAt: new Date().toISOString(),
      refreshSeconds: 600,
      news
    },
    {
      headers: {
        "Cache-Control": "no-store"
      }
    }
  );
}
