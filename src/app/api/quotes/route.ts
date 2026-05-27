import { NextResponse } from "next/server";
import { fetchLiveQuotes } from "@/services/market-api";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const symbols = (searchParams.get("symbols") ?? "PETR4,VALE3,ITUB4,HGLG11,BTC,ETH,SOL")
    .split(",")
    .map((symbol) => symbol.trim())
    .filter(Boolean);

  const quotes = await fetchLiveQuotes(symbols);

  return NextResponse.json(
    {
      updatedAt: new Date().toISOString(),
      refreshSeconds: 30,
      quotes
    },
    {
      headers: {
        "Cache-Control": "no-store"
      }
    }
  );
}
