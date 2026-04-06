"use client";

import { useState, useMemo } from "react";
import { useIngredients } from "@/services/queries";
import SearchInput from "@/components/atoms/search-input";
import IngredientCard from "@/components/atoms/ingredient-card";
import LoadingGrid from "@/components/atoms/loading-grid";
import EmptyState from "@/components/atoms/empty-state";

export default function IngredientList() {
  const { data: ingredients, isLoading, isError } = useIngredients();
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = useMemo(() => {
    if (!ingredients) return [];
    if (!searchQuery.trim()) return ingredients;
    const q = searchQuery.toLowerCase();
    return ingredients.filter((item) =>
      item.strIngredient.toLowerCase().includes(q)
    );
  }, [ingredients, searchQuery]);

  return (
    <section className="animate-fade-in relative">
      <div className="mb-16 relative">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] sm:text-xs font-bold mb-6 tracking-wider uppercase shadow-sm">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          Recipe Explorer v2.0
        </div>
        <h1 className="text-5xl sm:text-7xl font-black tracking-tight text-foreground leading-[1.1] mb-6">
          Cook with <br />
          <span className="text-transparent bg-clip-text bg-linear-to-r from-primary via-accent to-primary-light animate-gradient">confidence.</span>
        </h1>
        <p className="text-muted text-lg sm:text-xl max-w-2xl leading-relaxed font-medium">
          Transform simple ingredients into extraordinary meals. Find inspiration from our curated collection of global recipes.
        </p>
        <div className="mt-10 relative group max-w-2xl">
          <div className="absolute -inset-1 bg-linear-to-r from-primary/20 to-accent/20 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000" />
          <div className="relative">
            <SearchInput
              placeholder="What are you looking for today? (e.g. Chicken, Pasta...)"
              onSearch={setSearchQuery}
            />
          </div>
        </div>
      </div>

      {!isLoading && !isError && ingredients && (
        <p className="text-xs text-muted/60 mb-4">
          Showing {filtered.length} of {ingredients.length} ingredients
        </p>
      )}

      {isLoading && <LoadingGrid count={12} variant="ingredient" />}
      {isError && <EmptyState message="Failed to load ingredients. Please try again later." />}
      {!isLoading && !isError && filtered.length === 0 && (
        <EmptyState message={`No ingredients matching "${searchQuery}"`} />
      )}

      {!isLoading && !isError && filtered.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {filtered.map((ingredient) => (
            <IngredientCard
              key={ingredient.idIngredient}
              name={ingredient.strIngredient}
              description={ingredient.strDescription}
              thumbnail={ingredient.strThumb}
            />
          ))}
        </div>
      )}
    </section>
  );
}
