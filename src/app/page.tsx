import BlackjackLite from "@/components/BlackjackLite";
import SlotMachineLite from "@/components/SlotMachineLite";
import SnakeArena from "@/components/SnakeArena";

const featureCards = [
  {
    title: "Subscription-First Access",
    copy: "Stripe billing unlocks premium vault access for every casino and arcade cabinet."
  },
  {
    title: "Supabase Back-end",
    copy: "Auth, profile state, and score telemetry are ready for row-level security policies."
  },
  {
    title: "Render Ready",
    copy: "Deploy this Next.js service directly on Render with managed environment variables."
  }
];

export default function HomePage() {
  return (
    <main style={{ padding: "2rem 0 4rem" }}>
      <section className="container" style={{ marginBottom: "1.25rem" }}>
        <div className="panel glow" style={{ padding: "1.3rem" }}>
          <p style={{ color: "#ffc857", letterSpacing: 2, margin: 0 }}>RETROCADE VAULT · LAS VEGAS EDITION</p>
          <h1 style={{ margin: "0.3rem 0 0.6rem", fontSize: "clamp(2rem, 4vw, 3.4rem)" }}>
            Retro arcade + casino floor with premium subscription access
          </h1>
          <p style={{ maxWidth: 740, color: "#c7b9e7" }}>
            This starter platform gives you production-grade structure for cards, slots, and neon arcade riffs.
            It ships with Stripe subscription checkout hooks, Supabase integration points, and Render deployment docs.
          </p>
          <form action="/api/stripe/checkout" method="post" style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <input type="email" name="email" required placeholder="player@email.com" style={{ maxWidth: 290 }} />
            <button type="submit">Start Membership</button>
          </form>
        </div>
      </section>

      <section className="container grid grid-3" style={{ marginBottom: "1.25rem" }}>
        {featureCards.map((card) => (
          <article key={card.title} className="panel glow">
            <h3>{card.title}</h3>
            <p style={{ color: "#b6abd2" }}>{card.copy}</p>
          </article>
        ))}
      </section>

      <section className="container grid grid-3">
        <BlackjackLite />
        <SlotMachineLite />
        <SnakeArena />
      </section>
    </main>
  );
}
