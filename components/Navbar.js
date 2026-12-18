import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";

const links = [
  { href: "/", label: "Home" },
  { href: "/recipes", label: "Recipes" },
  { href: "/plan", label: "Meal Plan" },
];

export default function Navbar({ planCount }) {
  const [open, setOpen] = useState(false);
  const { pathname } = useRouter();

  return (
    <header className="navbar">
      <div className="nav-inner">
        <Link href="/" className="brand">
          <img src="/logo.svg" alt="" />
          PlateWise
        </Link>
        <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          ☰
        </button>
        <ul className={`nav-links ${open ? "open" : ""}`}>
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={pathname === l.href ? "active" : ""}
                onClick={() => setOpen(false)}
              >
                {l.label}
                {l.href === "/plan" && planCount > 0 && <span className="badge">{planCount}</span>}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
