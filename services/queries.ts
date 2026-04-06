"use client";

import { useQuery } from "@tanstack/react-query";
import {
  fetchIngredients,
  fetchMealsByIngredient,
  fetchMealDetail,
} from "./api";

export function useIngredients() {
  return useQuery({
    queryKey: ["ingredients"],
    queryFn: fetchIngredients,
    staleTime: 1000 * 60 * 10,
  });
}

export function useMealsByIngredient(ingredientName: string) {
  return useQuery({
    queryKey: ["meals", ingredientName],
    queryFn: () => fetchMealsByIngredient(ingredientName),
    enabled: !!ingredientName,
    staleTime: 1000 * 60 * 5,
  });
}

export function useMealDetail(mealId: string) {
  return useQuery({
    queryKey: ["meal", mealId],
    queryFn: () => fetchMealDetail(mealId),
    enabled: !!mealId,
    staleTime: 1000 * 60 * 5,
  });
}
