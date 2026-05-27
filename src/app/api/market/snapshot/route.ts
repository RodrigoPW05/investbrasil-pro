import { NextResponse } from "next/server";
import { fetchMarketSnapshot } from "@/services/market-api";

export async function GET() {
  const snapshot = await fetchMarketSnapshot();

  return NextResponse.json(snapshot, {
    headers: {
      "Cache-Control": "no-store"
    }
  });
}
