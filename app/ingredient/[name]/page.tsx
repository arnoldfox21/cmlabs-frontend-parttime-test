import { Metadata } from "next";
import MealList from "@/components/organisms/meal-list";

interface IngredientPageProps {
  params: Promise<{ name: string }>;
}

export async function generateMetadata({
  params,
}: IngredientPageProps): Promise<Metadata> {
  const { name } = await params;
  const decodedName = decodeURIComponent(name);
  return {
    title: `${decodedName} Meals — MealDB Explorer`,
    description: `Discover delicious meals made with ${decodedName}`,
  };
}

export default async function IngredientPage({
  params,
}: IngredientPageProps) {
  const { name } = await params;
  return <MealList ingredientName={name} />;
}
