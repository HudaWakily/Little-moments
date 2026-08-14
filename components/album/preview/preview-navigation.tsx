"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface PreviewNavigationProps {
  currentPage: number;
  totalPages: number;
  onPrevious: () => void;
  onNext: () => void;
  className?: string;
}

export function PreviewNavigation({
  currentPage,
  totalPages,
  onPrevious,
  onNext,
  className,
}: PreviewNavigationProps) {
  const isFirstPage = currentPage <= 0;
  const isLastPage = currentPage >= totalPages - 1;

  return (
    <div
      className={cn(
        "flex flex-col items-center gap-4 sm:flex-row sm:justify-between",
        className,
      )}
    >
      <div className="flex w-full items-center justify-center gap-3 sm:w-auto sm:justify-start">
        <button
          type="button"
          onClick={onPrevious}
          disabled={isFirstPage}
          aria-label="Página anterior"
          className={cn(
            "inline-flex h-11 w-11 items-center justify-center rounded-full border border-brand-border bg-brand-surface text-brand-text shadow-sm transition-all",
            "hover:border-brand-primary/40 hover:bg-brand-primary/5 hover:shadow-md",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2",
            "disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-brand-border disabled:hover:bg-brand-surface disabled:hover:shadow-sm",
          )}
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={onNext}
          disabled={isLastPage}
          aria-label="Próxima página"
          className={cn(
            "inline-flex h-11 w-11 items-center justify-center rounded-full border border-brand-border bg-brand-surface text-brand-text shadow-sm transition-all",
            "hover:border-brand-primary/40 hover:bg-brand-primary/5 hover:shadow-md",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2",
            "disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-brand-border disabled:hover:bg-brand-surface disabled:hover:shadow-sm",
          )}
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <p className="text-sm font-medium tabular-nums text-brand-muted">
        Página{" "}
        <span className="font-bold text-brand-text">{currentPage + 1}</span>
        {" / "}
        <span className="font-bold text-brand-text">{totalPages}</span>
      </p>
    </div>
  );
}
