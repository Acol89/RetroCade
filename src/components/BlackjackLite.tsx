"use client";

import { useMemo, useState } from "react";

const cards = [2, 3, 4, 5, 6, 7, 8, 9, 10, 10, 10, 10, 11];

function draw() {
  return cards[Math.floor(Math.random() * cards.length)];
}

function score(hand: number[]) {
  let total = hand.reduce((a, b) => a + b, 0);
  let aces = hand.filter((n) => n === 11).length;
  while (total > 21 && aces > 0) {
    total -= 10;
    aces -= 1;
  }
  return total;
}

export default function BlackjackLite() {
  const [dealer, setDealer] = useState([draw(), draw()]);
  const [player, setPlayer] = useState([draw(), draw()]);
  const [done, setDone] = useState(false);

  const dealerScore = useMemo(() => score(dealer), [dealer]);
  const playerScore = useMemo(() => score(player), [player]);

  const status = useMemo(() => {
    if (!done) return "In play";
    if (playerScore > 21) return "Bust - House wins";
    if (dealerScore > 21 || playerScore > dealerScore) return "You win";
    if (dealerScore === playerScore) return "Push";
    return "Dealer wins";
  }, [dealerScore, playerScore, done]);

  const stand = () => {
    let local = [...dealer];
    while (score(local) < 17) local.push(draw());
    setDealer(local);
    setDone(true);
  };

  const reset = () => {
    setDealer([draw(), draw()]);
    setPlayer([draw(), draw()]);
    setDone(false);
  };

  return (
    <div className="panel glow">
      <h3>Neon Blackjack</h3>
      <p>Dealer: {dealer.join(" • ")} ({done ? dealerScore : "?"})</p>
      <p>Player: {player.join(" • ")} ({playerScore})</p>
      <p>Status: <strong>{status}</strong></p>
      <div style={{ display: "flex", gap: 10 }}>
        <button onClick={() => !done && setPlayer((h) => [...h, draw()])} disabled={done}>Hit</button>
        <button className="secondary" onClick={stand} disabled={done}>Stand</button>
        <button onClick={reset}>Reset</button>
      </div>
    </div>
  );
}
