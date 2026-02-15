import { NextResponse } from "next/server";

const games = [
  { id: "blackjack-neon", type: "card", tier: "premium" },
  { id: "vegas-pixel-slots", type: "slot", tier: "premium" },
  { id: "snake-arena", type: "arcade", tier: "free" },
  { id: "poker-night-88", type: "card", tier: "premium" },
  { id: "asteroid-clone", type: "arcade", tier: "premium" }
];

export async function GET() {
  return NextResponse.json({ games });
}
