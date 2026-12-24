"use client";
import { useEffect } from "react";
import { ArrowDownToLine, Moon, Sun } from "lucide-react";
import { Brand } from "./brand";
import { GitHub } from "./icons/github";
import { docs, repository } from "@/constants/site-links";

function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  try {
    localStorage.setItem("siftforge-theme", next);
  } catch {
    /* Storage is optional. */
  }
}

export function Navigation() {
  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if (
        event.repeat ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey ||
        event.key.toLowerCase() !== "d"
      )
        return;
      if (
        event.target instanceof HTMLElement &&
        (event.target.isContentEditable ||
          event.target.matches("input, select, textarea"))
      )
        return;
      toggleTheme();
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);
  return (
    <header className="topbar">
      <nav className="wrap flex items-center" aria-label="Main">
        <Brand />
        <a className="docs-link" href={docs}>
          Docs
        </a>
        <a href={repository} className="repo" aria-label="GitHub">
          <GitHub width={17} />
          <span>GitHub</span>
        </a>
        <button
          type="button"
          title="Toggle theme (D)"
          aria-label="Toggle theme"
          aria-keyshortcuts="D"
          className="theme-button icon-button"
          onClick={toggleTheme}
        >
          <Sun size={18} />
          <Moon size={18} />
        </button>
        <a className="button" href="#install">
          Install <ArrowDownToLine size={15} />
        </a>
      </nav>
    </header>
  );
}
