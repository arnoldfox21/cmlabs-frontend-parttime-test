export interface Ingredient {
  idIngredient: string;
  strIngredient: string;
  strDescription: string | null;
  strType: string | null;
  strThumb?: string;
}

export interface MealPreview {
  strMeal: string;
  strMealThumb: string;
  idMeal: string;
}

export interface MealDetail {
  idMeal: string;
  strMeal: string;
  strDrinkAlternate: string | null;
  strCategory: string;
  strArea: string;
  strInstructions: string;
  strMealThumb: string;
  strTags: string | null;
  strYoutube: string | null;
  strSource: string | null;
  [key: `strIngredient${number}`]: string | null;
  [key: `strMeasure${number}`]: string | null;
}

export interface IngredientsResponse {
  meals: Ingredient[];
}

export interface MealsFilterResponse {
  meals: MealPreview[] | null;
}

export interface MealDetailResponse {
  meals: MealDetail[] | null;
}
