import Link from "next/link";
import Image from "next/image";

interface IngredientCardProps {
  name: string;
  description: string | null;
  thumbnail?: string;
}

export default function IngredientCard({ name, description, thumbnail }: IngredientCardProps) {
  const truncated = description
    ? description.length > 80
      ? `${description.slice(0, 80)}…`
      : description
    : "Discover recipes featuring this ingredient";

  const initial = name.charAt(0).toUpperCase();
  const colors = [
    "from-orange-500 to-red-500",
    "from-amber-500 to-orange-500",
    "from-yellow-500 to-amber-500",
    "from-rose-500 to-pink-500",
    "from-red-500 to-orange-600",
  ];
  const colorClass = colors[name.charCodeAt(0) % colors.length];

  return (
    <Link
      href={`/ingredient/${encodeURIComponent(name)}`}
      className="group relative flex flex-col p-4 sm:p-6 rounded-3xl bg-surface border border-border/60 hover:border-primary/40 hover:bg-surface-hover transition-all duration-500 overflow-hidden text-center h-full"
    >
      <div className="absolute inset-0 bg-linear-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      <div className="relative mx-auto mb-6">
        <div className="absolute -inset-2 bg-linear-to-br from-primary/10 to-accent/10 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className={`relative w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-linear-to-br ${colorClass} flex items-center justify-center shadow-xl shadow-black/5 overflow-hidden ring-4 ring-background/50`}>
          {thumbnail ? (
            <Image
              src={thumbnail}
              alt={name}
              fill
              sizes="(max-width: 640px) 112px, 128px"
              className="object-contain group-hover:scale-110 transition-transform duration-500 p-2"
            />
          ) : (
            <span className="text-white font-black text-4xl leading-none drop-shadow-md">{initial}</span>
          )}
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center">
        <h3 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors line-clamp-1 mb-2">
          {name}
        </h3>
        <p className="text-sm text-muted leading-relaxed line-clamp-2 min-h-[2.5rem]">
          {truncated}
        </p>
      </div>

      <div className="mt-6 flex items-center justify-center gap-2 text-xs font-bold text-primary opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 uppercase tracking-widest">
        Explore Meals
        <svg
          className="w-4 h-4 translate-x-0 group-hover:translate-x-1 transition-transform"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7l5 5-5 5" />
        </svg>
      </div>
    </Link>
  );
}
