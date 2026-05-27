import { NextResponse } from "next/server";
import { fetchAssetDetails } from "@/services/market-api";

export async function GET(
  _request: Request,
  { params }: { params: { ticker: string } }
) {
  const details = await fetchAssetDetails(params.ticker);

  return NextResponse.json(details, {
    headers: {
      "Cache-Control": "no-store"
    }
  });
}
