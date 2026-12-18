// Phase 1 uses static sample data. Phase 2 replaces this with live TheMealDB API calls.
const img = (text) => `https://placehold.co/400x300/ffe8d6/c4431d?text=${encodeURIComponent(text)}`;

export const sampleMeals = [
  { id: "1", name: "Spaghetti Carbonara", category: "Pasta", area: "Italian", thumb: img("Carbonara") },
  { id: "2", name: "Chicken Tikka Masala", category: "Chicken", area: "Indian", thumb: img("Tikka Masala") },
  { id: "3", name: "Beef Tacos", category: "Beef", area: "Mexican", thumb: img("Beef Tacos") },
  { id: "4", name: "Veggie Stir Fry", category: "Vegetarian", area: "Chinese", thumb: img("Stir Fry") },
  { id: "5", name: "Penne Arrabbiata", category: "Pasta", area: "Italian", thumb: img("Arrabbiata") },
  { id: "6", name: "Butter Chicken", category: "Chicken", area: "Indian", thumb: img("Butter Chicken") },
];
