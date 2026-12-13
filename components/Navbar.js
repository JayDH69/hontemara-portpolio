"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useTheme } from "./ThemeProvider";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/skills", label: "Skills" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200 bg-stone-50/95 backdrop-blur transition-colors duration-700 dark:border-violet-400/10 dark:bg-[#070913]/85">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12" aria-label="Main navigation">
        <Link href="/" className="text-xl font-black tracking-tight transition-transform duration-300 hover:-rotate-3 motion-safe:active:scale-95" aria-label="Jhepy Hontemara home">
          JH<span className="text-lime-600 dark:text-lime-300">.</span>
        </Link>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-stone-300 transition-all duration-300 hover:rotate-90 hover:border-lime-600 active:scale-90 md:hidden dark:border-stone-700"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label="Toggle navigation menu"
        >
          <span className="text-lg">{menuOpen ? "×" : "≡"}</span>
        </button>

        <div className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm transition-all duration-300 hover:-translate-y-0.5 ${
                pathname === link.href
                  ? "font-bold underline decoration-lime-500 decoration-2 underline-offset-8"
                  : "text-stone-600 hover:text-stone-950 dark:text-stone-300 dark:hover:text-white"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <button
            type="button"
            onClick={toggleTheme}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-300 text-xs transition-all duration-500 hover:rotate-180 hover:bg-lime-200 active:scale-90 dark:border-violet-300/20 dark:bg-violet-400/[0.04] dark:hover:border-cyan-300/50 dark:hover:bg-cyan-400/10"
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
          >
            {theme === "light" ? "Dark" : "Light"}
          </button>
        </div>

        {menuOpen && (
          <div id="mobile-menu" className="absolute left-0 right-0 top-20 border-b border-stone-200 bg-stone-50 px-5 py-6 transition-all duration-300 md:hidden dark:border-stone-800 dark:bg-stone-950">
            <div className="flex flex-col gap-5">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={pathname === link.href ? "font-bold text-lime-600" : ""}
                >
                  {link.label}
                </Link>
              ))}
              <button type="button" onClick={toggleTheme} className="w-fit rounded-full border border-stone-300 px-4 py-2 text-sm dark:border-stone-700">
                {theme === "light" ? "Dark mode" : "Light mode"}
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
