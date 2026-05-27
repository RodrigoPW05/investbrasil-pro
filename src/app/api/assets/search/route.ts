import { NextResponse } from "next/server";
import { searchAssets } from "@/services/market-api";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q") ?? "";
  const results = await searchAssets(query);

  return NextResponse.json(
    {
      query,
      updatedAt: new Date().toISOString(),
      results
    },
    {
      headers: {
        "Cache-Control": "no-store"
      }
    }
  );
}
