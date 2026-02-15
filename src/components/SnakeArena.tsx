"use client";

import { useState } from "react";

export default function SnakeArena() {
  const [score, setScore] = useState(0);
  const [alive, setAlive] = useState(true);

  return (
    <div className="panel glow">
      <h3>Retro Snake Arena</h3>
      <p>Tap grind mode to simulate old-school runs while we ship full canvas gameplay.</p>
      <p>Score: <strong>{score}</strong> · State: <strong>{alive ? "Alive" : "Crashed"}</strong></p>
      <div style={{ display: "flex", gap: 10 }}>
        <button className="secondary" onClick={() => alive && setScore((v) => v + Math.ceil(Math.random() * 15))}>Grind</button>
        <button onClick={() => setAlive(false)}>Crash</button>
        <button onClick={() => { setAlive(true); setScore(0); }}>New Run</button>
      </div>
    </div>
  );
}
