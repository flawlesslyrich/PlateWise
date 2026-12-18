import Link from "next/link";

export default function Plan({ plan, removeFromPlan, clearPlan }) {
  return (
    <>
      <h1>My Meal Plan</h1>

      {plan.length === 0 ? (
        <p className="notice">
          Your plan is empty. <Link href="/recipes"><u>Browse recipes</u></Link> to add some meals.
        </p>
      ) : (
        <>
          <div className="row">
            <p className="muted">{plan.length} meal(s) planned</p>
            <button className="btn btn-outline" onClick={clearPlan}>Clear plan</button>
          </div>
          <ul className="plan-list">
            {plan.map((m) => (
              <li key={m.id} className="plan-item">
                <img src={m.thumb} alt="" />
                <div>
                  <strong>{m.name}</strong>
                  <div className="muted">{m.category} · {m.area}</div>
                </div>
                <button className="btn btn-outline" onClick={() => removeFromPlan(m.id)}>Remove</button>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}
