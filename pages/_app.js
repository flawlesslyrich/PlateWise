import { useState } from "react";
import Layout from "../components/Layout";
import "../styles/globals.css";

export default function App({ Component, pageProps }) {
  // State is lifted here so every page shares the same meal plan.
  const [plan, setPlan] = useState([]);

  const addToPlan = (meal) =>
    setPlan((prev) => (prev.some((m) => m.id === meal.id) ? prev : [...prev, meal]));
  const removeFromPlan = (id) => setPlan((prev) => prev.filter((m) => m.id !== id));
  const clearPlan = () => setPlan([]);

  return (
    <Layout planCount={plan.length}>
      <Component
        {...pageProps}
        plan={plan}
        addToPlan={addToPlan}
        removeFromPlan={removeFromPlan}
        clearPlan={clearPlan}
      />
    </Layout>
  );
}
