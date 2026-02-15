"use client";

import { useMemo, useState } from "react";

const symbols = ["🍒", "💎", "7️⃣", "🪙", "🕹️", "🎰"];

export default function SlotMachineLite() {
  const [reels, setReels] = useState(["🎰", "🎰", "🎰"]);
  const [spins, setSpins] = useState(0);

  const payout = useMemo(() => {
    if (new Set(reels).size === 1) return "JACKPOT";
    if (new Set(reels).size === 2) return "Mini Win";
    return "No Match";
  }, [reels]);

  const spin = () => {
    setReels(
      Array.from({ length: 3 }, () => symbols[Math.floor(Math.random() * symbols.length)])
    );
    setSpins((v) => v + 1);
  };

  return (
    <div className="panel glow">
      <h3>Vegas Pixel Slots</h3>
      <p style={{ fontSize: "2rem", letterSpacing: 8 }}>{reels.join(" ")}</p>
      <p>Result: <strong>{payout}</strong> · Spins: {spins}</p>
      <button onClick={spin}>Spin</button>
    </div>
  );
}
