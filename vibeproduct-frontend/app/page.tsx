"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { CardSkeleton } from "@/components/CardSkeleton";
import { ItemCard } from "@/components/ItemCard";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { fetchItems } from "@/lib/api";
import type { DashboardItem } from "@/lib/types";

export default function Home() {
  const [query, setQuery] = useState("");
  const [items, setItems] = useState<DashboardItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const debouncedQuery = useDebouncedValue(query, 300);

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();

    async function load() {
      try {
        setError(null);
        setIsUpdating(true);
        const nextItems = await fetchItems(debouncedQuery, controller.signal);
        if (!cancelled) {
          setItems(nextItems);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Something went wrong loading items."
          );
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
          setIsUpdating(false);
        }
      }
    }

    void load();
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [debouncedQuery]);

  const resultLabel = useMemo(() => {
    const count = items.length;
    return `${count} result${count === 1 ? "" : "s"} found`;
  }, [items.length]);

  return (
    <main className="animated-dashboard-bg animate-gradient-shift px-4 py-8 sm:px-6 lg:px-10">
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="mx-auto w-full max-w-6xl rounded-2xl border border-white/20 bg-white/60 p-6 shadow-2xl backdrop-blur-xl transition-colors duration-300 dark:bg-white/10 sm:p-8"
      >
        <header>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Vibe Dashboard
          </h1>
          <p className="mt-2 text-sm text-slate-600 sm:text-base dark:text-slate-200">
            Explore tools with live search
          </p>
        </header>

        <section className="mt-6">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              size={18}
            />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search tools, categories, or tags..."
              className="w-full rounded-xl border border-white/30 bg-white/80 py-3 pl-11 pr-24 text-sm text-slate-900 shadow-sm outline-none transition-all duration-300 placeholder:text-slate-500 focus:border-blue-300 focus:ring-4 focus:ring-blue-400/30 dark:border-white/20 dark:bg-slate-900/70 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-blue-300/50"
            />
            {query && (
              <motion.button
                type="button"
                onClick={() => setQuery("")}
                whileHover={{
                  y: -1,
                  boxShadow:
                    "0 10px 20px -14px rgba(37, 99, 235, 0.45), 0 0 0 1px rgba(147, 197, 253, 0.55)"
                }}
                whileTap={{ scale: 0.96 }}
                transition={{ duration: 0.16 }}
                className="absolute right-8 top-1/2 flex -translate-y-1/2 cursor-pointer items-center gap-1 rounded-md border border-slate-300/80 bg-white/80 px-2 py-1 text-xs font-medium text-slate-700 transition-all duration-200 hover:bg-white focus:outline-none focus:ring-2 focus:ring-blue-300 active:shadow-sm dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                <X size={12} />
                Clear
              </motion.button>
            )}
            {isUpdating && (
              <span className="absolute right-4 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-blue-400 animate-pulse" />
            )}
          </div>
        </section>

        <section className="mt-4">
          <p className="text-sm font-medium text-slate-700 dark:text-slate-100">
            {resultLabel}
          </p>
        </section>

        {error ? (
          <section className="mt-10 rounded-xl border border-red-200/40 bg-red-50/80 p-4 text-sm text-red-700 dark:border-red-200/20 dark:bg-red-900/20 dark:text-red-200">
            Unable to load data: {error}
          </section>
        ) : null}

        {!error && isLoading ? (
          <section className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <CardSkeleton key={`skeleton-${index}`} />
            ))}
          </section>
        ) : null}

        {!error && !isLoading && items.length === 0 ? (
          <section className="mt-12 rounded-xl border border-white/20 bg-white/40 p-8 text-center dark:bg-slate-900/50">
            <p className="text-xl font-semibold text-slate-900 dark:text-white">
              {"No vibes found \u2728"}
            </p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Try another search
            </p>
          </section>
        ) : null}

        {!error && !isLoading && items.length > 0 ? (
          <AnimatePresence mode="wait">
            <motion.section
              key={debouncedQuery}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
            >
              {items.map((item, index) => (
                <ItemCard key={item.id} item={item} index={index} />
              ))}
            </motion.section>
          </AnimatePresence>
        ) : null}

        <footer className="mt-10 text-center text-xs text-slate-500 dark:text-slate-200">
          Built for fast, focused product exploration
        </footer>
      </motion.section>
    </main>
  );
}


