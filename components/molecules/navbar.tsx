import Link from "next/link";
import ThemeToggle from "@/components/atoms/theme-toggle";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-border/50 bg-background/70 backdrop-blur-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-9 h-9">
              <div className="absolute inset-0 rounded-xl bg-primary/20 blur-md group-hover:bg-primary/30 transition-all duration-300" />
              <div className="relative w-9 h-9 rounded-xl bg-linear-to-br from-primary to-accent flex items-center justify-center shadow-lg">
                <span className="text-white font-black text-lg leading-none">M</span>
              </div>
            </div>
            <div>
              <span className="font-bold text-lg tracking-tight text-foreground group-hover:text-primary transition-colors">
                MealDB
              </span>
              <span className="hidden sm:inline text-muted text-sm ml-2 font-normal">
                Explorer
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="text-sm text-muted hover:text-primary transition-colors font-medium px-3 py-1.5 rounded-lg hover:bg-surface-hover"
            >
              Ingredients
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </nav>
  );
}
