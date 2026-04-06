import {
  IngredientsResponse,
  MealsFilterResponse,
  MealDetailResponse,
  Ingredient,
  MealPreview,
  MealDetail,
} from "@/services/types";

const BASE_URL = "https://www.themealdb.com/api/json/v1/1";

export async function fetchIngredients(): Promise<Ingredient[]> {
  const res = await fetch(`${BASE_URL}/list.php?i=list`);
  if (!res.ok) throw new Error("Failed to fetch ingredients");
  const data: IngredientsResponse = await res.json();
  return (data.meals ?? []).slice(0, 50);
}

export async function fetchMealsByIngredient(
  ingredientName: string
): Promise<MealPreview[]> {
  const res = await fetch(
    `${BASE_URL}/filter.php?i=${encodeURIComponent(ingredientName)}`
  );
  if (!res.ok) throw new Error("Failed to fetch meals");
  const data: MealsFilterResponse = await res.json();
  return data.meals ?? [];
}

export async function fetchMealDetail(
  mealId: string
): Promise<MealDetail | null> {
  const res = await fetch(
    `${BASE_URL}/lookup.php?i=${encodeURIComponent(mealId)}`
  );
  if (!res.ok) throw new Error("Failed to fetch meal detail");
  const data: MealDetailResponse = await res.json();
  return data.meals?.[0] ?? null;
}

export function extractRecipeItems(
  meal: MealDetail
): { ingredient: string; measure: string }[] {
  const items: { ingredient: string; measure: string }[] = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[
      `strIngredient${i}` as keyof MealDetail
    ] as string | null;
    const measure = meal[
      `strMeasure${i}` as keyof MealDetail
    ] as string | null;
    if (ingredient && ingredient.trim()) {
      items.push({
        ingredient: ingredient.trim(),
        measure: measure?.trim() ?? "",
      });
    }
  }
  return items;
}

export function extractYouTubeId(url: string | null): string | null {
  if (!url) return null;
  const match = url.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  return match?.[1] ?? null;
}
