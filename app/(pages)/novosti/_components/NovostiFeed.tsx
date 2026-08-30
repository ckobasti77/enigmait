"use client";

import { useEffect, useState, useMemo } from "react";
import {
  isValidCategory,
  type PostCategory,
  type PublicPostSummary,
} from "@/lib/convex";
import CategoryFilter from "./CategoryFilter";
import PostCard from "./PostCard";

type NovostiFeedProps = {
  initialPosts: PublicPostSummary[];
};

export default function NovostiFeed({ initialPosts }: NovostiFeedProps) {
  const [activeCategory, setActiveCategory] = useState<PostCategory | undefined>(
    undefined
  );

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const cat = params.get("category");
    if (isValidCategory(cat)) {
      setActiveCategory(cat);
    }
  }, []);

  const handleSelectCategory = (cat?: PostCategory) => {
    setActiveCategory(cat);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      if (cat) {
        url.searchParams.set("category", cat);
      } else {
        url.searchParams.delete("category");
      }
      window.history.pushState({}, "", url.toString());
    }
  };

  const filteredPosts = useMemo(() => {
    if (!activeCategory) return initialPosts;
    return initialPosts.filter((post) => post.category === activeCategory);
  }, [initialPosts, activeCategory]);

  return (
    <>
      <div className="mb-10">
        <CategoryFilter
          activeCategory={activeCategory}
          onSelectCategory={handleSelectCategory}
        />
      </div>

      {filteredPosts.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPosts.map((post) => (
            <PostCard key={post._id} post={post} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-theme theme-card-muted py-16 text-center">
          <span className="font-accent text-sm uppercase tracking-widest text-cyan-400">
            U pripremi
          </span>
          <h3 className="mt-2 text-xl font-semibold text-theme-primary">
            Trenutno nema objavljenih tekstova za ovu temu.
          </h3>
          <p className="mt-2 max-w-md text-sm text-theme-muted">
            Novi tekstovi i analize se objavljuju redovno. Pogledajte ostale
            kategorije ili se vratite na sve teme.
          </p>
          <div className="mt-6">
            <button
              type="button"
              onClick={() => handleSelectCategory(undefined)}
              className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-theme theme-card px-5 py-2.5 text-sm font-semibold text-theme-primary hover:border-cyan-400/40 transition-colors"
            >
              Pogledajte sve teme
            </button>
          </div>
        </div>
      )}
    </>
  );
}
