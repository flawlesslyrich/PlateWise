import { useState } from "react";
import Link from "next/link";
import RecipeCard from "../components/RecipeCard";
import { sampleMeals } from "../data/sampleMeals";

const categories = ["All", ...new Set(sampleMeals.map((m) => m.category))];

export default function Home({ plan, addToPlan }) {
  const [category, setCategory] = useState("All");
  const featured = sampleMeals.filter((m) => category === "All" || m.category === category);

  return (
    <>
      <section className="hero">
        <h1>Plan your week. Shop once.</h1>
        <p>Pick meals, build a weekly plan, and get one combined shopping list.</p>
        <Link href="/recipes" className="btn">Browse recipes</Link>
      </section>

      <h2>Featured meals</h2>
      <div className="chips">
        {categories.map((c) => (
          <button
            key={c}
            className={`chip ${c === category ? "chip-active" : ""}`}
            onClick={() => setCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid">
        {featured.map((m) => (
          <RecipeCard key={m.id} meal={m} inPlan={plan.some((p) => p.id === m.id)} onAdd={addToPlan} />
        ))}
      </div>
    </>
  );
}
