import { NextRequest, NextResponse } from "next/server";

const API_KEY = process.env.BALLDONTLIE_API_KEY;

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const name = searchParams.get("name") || "lebron"; // default to LeBron

  try {
    const res = await fetch(
      `https://api.balldontlie.io/v1/players?search=${encodeURIComponent(name)}`,
      {
        headers: { Authorization: `Bearer ${API_KEY}` },
      }
    );

    const data = await res.json();
    const player = data.data[0];

    if (!player) {
      return NextResponse.json({ error: "Player not found" }, { status: 404 });
    }

    return NextResponse.json(player);
  } catch (err) {
    return NextResponse.json({ error: "Failed to fetch player" }, { status: 500 });
  }
}
