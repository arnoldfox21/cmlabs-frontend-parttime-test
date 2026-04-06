"use client";

import { useState, useMemo } from "react";
import { useMealsByIngredient } from "@/services/queries";
import SearchInput from "@/components/atoms/search-input";
import MealCard from "@/components/atoms/meal-card";
import LoadingGrid from "@/components/atoms/loading-grid";
import EmptyState from "@/components/atoms/empty-state";
import PageHeader from "@/components/atoms/page-header";
import BackButton from "@/components/atoms/back-button";

interface MealListProps {
  ingredientName: string;
}

export default function MealList({ ingredientName }: MealListProps) {
  const decodedName = decodeURIComponent(ingredientName);
  const { data: meals, isLoading, isError } = useMealsByIngredient(decodedName);
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = useMemo(() => {
    if (!meals) return [];
    if (!searchQuery.trim()) return meals;
    const q = searchQuery.toLowerCase();
    return meals.filter((meal) => meal.strMeal.toLowerCase().includes(q));
  }, [meals, searchQuery]);

  return (
    <section className="animate-fade-in">
      <BackButton />
      <PageHeader
        title={decodedName}
        subtitle={`Meals made with ${decodedName}`}
      />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <SearchInput
          placeholder="Search meals by name..."
          onSearch={setSearchQuery}
        />
        {!isLoading && !isError && meals && (
          <p className="text-xs text-muted/60 shrink-0">
            {filtered.length} of {meals.length} meals
          </p>
        )}
      </div>

      {isLoading && <LoadingGrid count={8} variant="meal" />}
      {isError && <EmptyState message="Failed to load meals. Please try again later." />}
      {!isLoading && !isError && filtered.length === 0 && (
        <EmptyState message={`No meals found for "${searchQuery}"`} />
      )}
      {!isLoading && !isError && filtered.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {filtered.map((meal) => (
            <MealCard
              key={meal.idMeal}
              id={meal.idMeal}
              name={meal.strMeal}
              thumbnail={meal.strMealThumb}
            />
          ))}
        </div>
      )}
    </section>
  );
}
