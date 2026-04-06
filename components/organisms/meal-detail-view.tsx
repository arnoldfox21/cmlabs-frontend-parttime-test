"use client";

import Image from "next/image";
import { useMealDetail } from "@/services/queries";
import { extractRecipeItems, extractYouTubeId } from "@/services/api";
import BackButton from "@/components/atoms/back-button";
import YouTubeEmbed from "@/components/atoms/youtube-embed";
import EmptyState from "@/components/atoms/empty-state";

interface MealDetailViewProps {
  mealId: string;
}

export default function MealDetailView({ mealId }: MealDetailViewProps) {
  const { data: meal, isLoading, isError } = useMealDetail(mealId);

  if (isLoading) {
    return (
      <div className="animate-fade-in space-y-6">
        <div className="h-8 w-16 rounded-lg animate-shimmer" />
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2 aspect-square rounded-2xl animate-shimmer" />
          <div className="lg:col-span-3 space-y-4">
            <div className="h-10 w-3/4 rounded-xl animate-shimmer" />
            <div className="flex gap-2">
              <div className="h-7 w-24 rounded-full animate-shimmer" />
              <div className="h-7 w-20 rounded-full animate-shimmer" />
            </div>
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="h-4 w-full rounded-md animate-shimmer" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (isError || !meal) {
    return <EmptyState message="Failed to load meal details." />;
  }

  const recipeItems = extractRecipeItems(meal);
  const youtubeId = extractYouTubeId(meal.strYoutube);

  return (
    <article className="animate-fade-in">
      <BackButton />

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
        <div className="lg:col-span-2">
          <div className="aspect-square rounded-2xl overflow-hidden border border-border/60 shadow-2xl shadow-black/40 sticky top-24">
            <Image
              src={meal.strMealThumb}
              alt={meal.strMeal}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 ring-1 ring-inset ring-white/5 rounded-2xl" />
          </div>
        </div>

        <div className="lg:col-span-3">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight leading-tight">
            {meal.strMeal}
          </h1>

          <div className="flex flex-wrap gap-2 mt-4">
            {meal.strCategory && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/15 text-primary border border-primary/20">
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                {meal.strCategory}
              </span>
            )}
            {meal.strArea && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-accent/10 text-accent border border-accent/20">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                {meal.strArea}
              </span>
            )}
            {meal.strTags?.split(",").map((tag: string) => (
              <span key={tag} className="px-3 py-1 rounded-full text-xs font-medium bg-surface-2 border border-border/60 text-muted">
                {tag.trim()}
              </span>
            ))}
          </div>

          {recipeItems.length > 0 && (
            <div className="mt-8">
              <h2 className="text-base font-bold text-foreground mb-3 flex items-center gap-2">
                <span className="w-1 h-4 rounded-full bg-primary" />
                Recipe ({recipeItems.length} ingredients)
              </h2>
              <div className="bg-surface rounded-2xl border border-border/60 overflow-hidden">
                {recipeItems.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between px-4 py-3 border-b border-border/40 last:border-b-0 hover:bg-surface-hover transition-colors"
                  >
                    <span className="text-sm text-foreground font-medium">{item.ingredient}</span>
                    <span className="text-sm text-muted text-right ml-4">{item.measure}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-12">
        <h2 className="text-base font-bold text-foreground mb-4 flex items-center gap-2">
          <span className="w-1 h-4 rounded-full bg-primary" />
          Instructions
        </h2>
        <div className="bg-surface rounded-2xl border border-border/60 p-6 sm:p-8">
          <div className="space-y-4">
            {meal.strInstructions.split("\r\n").filter(Boolean).map((paragraph: string, idx: number) => (
              <p key={idx} className="text-foreground/80 leading-relaxed text-sm sm:text-base">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>

      {youtubeId && (
        <div className="mt-12">
          <h2 className="text-base font-bold text-foreground mb-4 flex items-center gap-2">
            <span className="w-1 h-4 rounded-full bg-primary" />
            Video Tutorial
          </h2>
          <YouTubeEmbed videoId={youtubeId} title={meal.strMeal} />
        </div>
      )}
    </article>
  );
}
