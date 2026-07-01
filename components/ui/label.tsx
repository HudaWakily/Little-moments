import { cn } from "@/lib/utils";

interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean;
}

export function Label({ className, required, children, ...props }: LabelProps) {
  return (
    <label
      className={cn("block text-sm font-semibold text-brand-text", className)}
      {...props}
    >
      {children}
      {required && (
        <span className="ml-1 text-brand-primary" aria-hidden="true">
          *
        </span>
      )}
    </label>
  );
}
