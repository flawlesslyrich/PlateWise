import { useState } from "react";
import RecipeCard from "../components/RecipeCard";
import SearchBar from "../components/SearchBar";
import { sampleMeals } from "../data/sampleMeals";

export default function Recipes({ plan, addToPlan }) {
  const [query, setQuery] = useState("");

  const results = sampleMeals.filter((m) =>
    m.name.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <>
      <h1>Recipes</h1>
      <SearchBar value={query} onChange={setQuery} />
      <p className="muted">{results.length} meal(s) found</p>

      {results.length === 0 ? (
        <p className="notice">No meals match “{query}”. Try another search.</p>
      ) : (
        <div className="grid">
          {results.map((m) => (
            <RecipeCard key={m.id} meal={m} inPlan={plan.some((p) => p.id === m.id)} onAdd={addToPlan} />
          ))}
        </div>
      )}
    </>
  );
}
