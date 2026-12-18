# PlateWise — Phase 1 (CPAN 144 Group Project)

A weekly meal planner built with **Next.js (Pages Router)** and **React**.
Phase 1 covers the project skeleton: layout components, routing, lifted state, and responsive styling.
Data is static sample data for now; the TheMealDB API is added in Phase 2.

## Run it
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Structure
```
components/   Navbar, Footer, Layout, RecipeCard, SearchBar
pages/        index (Home), recipes, plan, _app (shared state)
data/         sampleMeals.js (placeholder data)
styles/       globals.css
public/       logo.svg and other assets
```

## Phase 1 requirements checklist
- **Structure:** separate `components`, `pages`, `public` (assets) folders
- **Components (5):** Navbar, Footer, Layout, RecipeCard, SearchBar
- **State:** meal plan lives in `_app.js` and is passed down as props (lifted state)
- **Routing:** `/`, `/recipes`, `/plan` using `next/link`
- **Interactive per page:** Home = category chips, Recipes = live search, Plan = remove / clear buttons
- **Styling:** one CSS file, shared color variables, responsive grid + mobile hamburger menu

## Team
| Member | Responsibility |
|---|---|
| Member 1 | Frontend / layout |
| Member 2 | State and component logic |
| Member 3 | Styling and UI/UX |
| Member 4 | API integration (Phase 2) |
