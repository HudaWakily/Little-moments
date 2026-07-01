import { cn } from "@/lib/utils";
import { ALBUM_FORM_STEPS, type AlbumFormStep } from "@/types";

interface StepIndicatorProps {
  currentStep: AlbumFormStep;
}

export function StepIndicator({ currentStep }: StepIndicatorProps) {
  return (
    <ol className="flex items-center justify-center gap-2 sm:gap-4">
      {ALBUM_FORM_STEPS.map((step, index) => {
        const isActive = step.id === currentStep;
        const isCompleted = step.id < currentStep;

        return (
          <li key={step.id} className="flex items-center gap-2 sm:gap-4">
            <div className="flex items-center gap-2">
              <span
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold transition-all duration-300",
                  isActive && "bg-brand-primary text-white shadow-md shadow-brand-primary/25",
                  isCompleted && "bg-brand-primary/20 text-brand-primary",
                  !isActive && !isCompleted && "bg-brand-border/60 text-brand-muted",
                )}
                aria-current={isActive ? "step" : undefined}
              >
                {step.id}
              </span>
              <span
                className={cn(
                  "hidden text-sm font-semibold sm:inline",
                  isActive ? "text-brand-text" : "text-brand-muted",
                )}
              >
                {step.label}
              </span>
            </div>

            {index < ALBUM_FORM_STEPS.length - 1 && (
              <div
                aria-hidden="true"
                className={cn(
                  "h-px w-6 sm:w-10 transition-colors duration-300",
                  isCompleted ? "bg-brand-primary/40" : "bg-brand-border",
                )}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}
