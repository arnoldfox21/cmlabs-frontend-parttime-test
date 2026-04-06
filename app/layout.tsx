import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/molecules/navbar";
import QueryProvider from "@/components/providers/query-provider";
import { ThemeProvider } from "@/components/providers/theme-provider";
import BackgroundElements from "@/components/atoms/background-elements";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MealDB Explorer — Discover Recipes by Ingredient",
  description:
    "Explore thousands of recipes from world-wide kitchens, discover new meals, and follow step-by-step cooking instructions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <BackgroundElements />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <QueryProvider>
            <Navbar />
            <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
              {children}
            </main>
            <footer className="border-t border-border/50 py-8 text-center bg-surface/30">
              <p className="text-sm text-muted">
                Data by{" "}
                <a
                  href="https://www.themealdb.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary-light transition-colors font-medium"
                >
                  TheMealDB
                </a>
              </p>
            </footer>
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
