"use client";

import { motion } from "framer-motion";
import { Loader2, UploadCloud } from "lucide-react";
import type { UploadProgress } from "@/src/lib/upload/types";

interface UploadProgressPanelProps {
  progress: UploadProgress;
}

export function UploadProgressPanel({ progress }: UploadProgressPanelProps) {
  const isActive = progress.status === "uploading" || progress.status === "saving";

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-3xl border border-brand-border/80 bg-brand-accent/20 p-6"
      role="status"
      aria-live="polite"
    >
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-primary/15 text-brand-primary">
          {isActive ? (
            <Loader2 className="h-6 w-6 animate-spin" aria-hidden="true" />
          ) : (
            <UploadCloud className="h-6 w-6" aria-hidden="true" />
          )}
        </div>

        <div className="min-w-0 flex-1">
          <p className="font-display text-lg font-bold text-brand-text">
            {progress.status === "saving"
              ? "Salvando fotos..."
              : progress.status === "complete"
                ? "Upload concluído!"
                : "Enviando fotos..."}
          </p>
          <p className="mt-1 text-sm text-brand-muted">
            {progress.currentLabel}
            {progress.total > 0 && (
              <span>
                {" "}
                · {Math.min(progress.current + 1, progress.total)} de{" "}
                {progress.total}
              </span>
            )}
          </p>

          <div className="mt-4 h-2 overflow-hidden rounded-full bg-brand-border/60">
            <motion.div
              className="h-full rounded-full bg-brand-primary"
              initial={{ width: 0 }}
              animate={{ width: `${progress.percentage}%` }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            />
          </div>

          <p className="mt-2 text-right text-xs font-semibold text-brand-primary">
            {progress.percentage}%
          </p>
        </div>
      </div>
    </motion.div>
  );
}
