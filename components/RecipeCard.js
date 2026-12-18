export default function RecipeCard({ meal, inPlan, onAdd }) {
  return (
    <article className="card">
      <img src={meal.thumb} alt={meal.name} loading="lazy" />
      <div className="card-body">
        <span className="tag">{meal.category}</span>
        <h3>{meal.name}</h3>
        <p className="muted">{meal.area} cuisine</p>
        <button className="btn" onClick={() => onAdd(meal)} disabled={inPlan}>
          {inPlan ? "In plan ✓" : "Add to plan"}
        </button>
      </div>
    </article>
  );
}
