export function CardSkeleton() {
  return (
    <div className="rounded-xl border border-white/20 bg-white/60 p-5 shadow-lg backdrop-blur-md dark:border-white/10 dark:bg-slate-900/70">
      <div className="h-5 w-32 animate-pulse rounded bg-slate-200 dark:bg-slate-700" />
      <div className="mt-3 h-4 w-full animate-pulse rounded bg-slate-200 dark:bg-slate-700" />
      <div className="mt-2 h-4 w-5/6 animate-pulse rounded bg-slate-200 dark:bg-slate-700" />
      <div className="mt-4 flex gap-2">
        <div className="h-6 w-16 animate-pulse rounded-full bg-slate-200 dark:bg-slate-700" />
        <div className="h-6 w-24 animate-pulse rounded-full bg-slate-200 dark:bg-slate-700" />
      </div>
    </div>
  );
}
