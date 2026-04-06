import { Metadata } from "next";
import MealDetailView from "@/components/organisms/meal-detail-view";

interface MealPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: MealPageProps): Promise<Metadata> {
  const { id } = await params;
  return {
    title: `Meal #${id} — MealDB Explorer`,
    description: `View detailed recipe and cooking instructions for meal #${id}`,
  };
}

export default async function MealPage({ params }: MealPageProps) {
  const { id } = await params;
  return <MealDetailView mealId={id} />;
}
