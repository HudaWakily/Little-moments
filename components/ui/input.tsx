import { cn } from "@/lib/utils";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

export function Input({ className, error, ...props }: InputProps) {
  return (
    <input
      className={cn(
        "w-full rounded-2xl border bg-brand-surface px-4 py-3 text-brand-text",
        "placeholder:text-brand-muted/60",
        "transition-all duration-300 ease-out",
        "focus:outline-none focus:ring-2 focus:ring-brand-primary/30 focus:border-brand-primary",
        error
          ? "border-red-300 focus:border-red-400 focus:ring-red-200"
          : "border-brand-border hover:border-brand-primary/40",
        className,
      )}
      {...props}
    />
  );
}
