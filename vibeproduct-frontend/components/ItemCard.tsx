import clsx from "clsx";
import { motion } from "framer-motion";
import type { DashboardItem } from "@/lib/types";

type ItemCardProps = {
  item: DashboardItem;
  index: number;
};

export function ItemCard({ item, index }: ItemCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      animate={{
        opacity: 1,
        y: 0,
        transition: { duration: 0.25, delay: index * 0.05 }
      }}
      whileHover={{
        y: -4,
        boxShadow:
          "0 20px 40px -18px rgba(37, 99, 235, 0.45), 0 0 0 1px rgba(148, 163, 184, 0.25)"
      }}
      whileTap={{
        scale: 0.98,
        y: -1,
        boxShadow:
          "0 8px 18px -12px rgba(15, 23, 42, 0.45), 0 0 0 1px rgba(148, 163, 184, 0.18)"
      }}
      className={clsx(
        "group cursor-pointer select-none rounded-xl border border-white/25 bg-white/70 p-5 shadow-lg backdrop-blur-md",
        "transition-all duration-200 hover:shadow-2xl active:scale-[0.985]",
        "hover:ring-1 hover:ring-blue-200/70",
        "dark:border-white/10 dark:bg-slate-900/70"
      )}
      style={{ touchAction: "manipulation" }}
    >
      <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
        {item.name}
      </h3>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
        {item.description}
      </p>
      <div className="mt-4 flex gap-2">
        <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700 dark:border-blue-300/20 dark:bg-blue-500/20 dark:text-blue-200">
          {item.category}
        </span>
        <span className="rounded-full border border-fuchsia-200 bg-fuchsia-50 px-2.5 py-1 text-xs font-medium text-fuchsia-700 dark:border-fuchsia-300/20 dark:bg-fuchsia-500/20 dark:text-fuchsia-200">
          {item.tag}
        </span>
      </div>
    </motion.article>
  );
}
