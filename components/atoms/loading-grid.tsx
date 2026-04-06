interface LoadingGridProps {
  count?: number;
  variant?: "ingredient" | "meal";
}

export default function LoadingGrid({ count = 12, variant = "ingredient" }: LoadingGridProps) {
  if (variant === "meal") {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="rounded-2xl bg-surface border border-border/60 overflow-hidden">
            <div className="aspect-square animate-shimmer" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="flex flex-col items-center p-6 rounded-3xl bg-surface border border-border/60 space-y-4">
          <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl animate-shimmer shrink-0" />
          <div className="w-full space-y-2 flex flex-col items-center">
            <div className="h-4 w-3/4 rounded-md animate-shimmer" />
            <div className="h-3 w-full rounded-md animate-shimmer" />
          </div>
        </div>
      ))}
    </div>
  );
}
