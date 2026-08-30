"use client";

import { ALL_CATEGORIES, POST_CATEGORIES, type PostCategory } from "@/lib/convex";

type CategoryFilterProps = {
  activeCategory?: PostCategory;
  onSelectCategory?: (category?: PostCategory) => void;
};

export default function CategoryFilter({
  activeCategory,
  onSelectCategory,
}: CategoryFilterProps) {
  return (
    <nav
      aria-label="Kategorije novosti"
      className="flex flex-wrap items-center gap-2 pt-2"
    >
      <button
        type="button"
        onClick={() => onSelectCategory?.(undefined)}
        className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs tracking-wide transition-colors ${
          !activeCategory
            ? "border-cyan-400/60 bg-cyan-400/10 text-cyan-300 font-medium"
            : "border-theme theme-card-muted text-theme-muted hover:border-theme-primary hover:text-theme-primary"
        }`}
      >
        Sve teme
      </button>
      {ALL_CATEGORIES.map((catKey) => {
        const cat = POST_CATEGORIES[catKey];
        const isActive = activeCategory === catKey;
        return (
          <button
            key={catKey}
            type="button"
            onClick={() => onSelectCategory?.(catKey)}
            className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs tracking-wide transition-colors ${
              isActive
                ? "border-cyan-400/60 bg-cyan-400/10 text-cyan-300 font-medium"
                : "border-theme theme-card-muted text-theme-muted hover:border-theme-primary hover:text-theme-primary"
            }`}
          >
            {cat.label}
          </button>
        );
      })}
    </nav>
  );
}
