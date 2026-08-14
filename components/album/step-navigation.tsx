import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface StepNavigationProps {
  onPrevious: () => void;
  onNext: () => void;
  isLoading?: boolean;
  loadingLabel?: string;
  nextLabel?: string;
  hideNext?: boolean;
}

export function StepNavigation({
  onPrevious,
  onNext,
  isLoading = false,
  loadingLabel = "Salvando...",
  nextLabel = "Próximo",
  hideNext = false,
}: StepNavigationProps) {
  return (
    <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
      <Button
        type="button"
        variant="outline"
        onClick={onPrevious}
        disabled={isLoading}
        className="w-full sm:w-auto"
      >
        <ChevronLeft className="mr-1 h-4 w-4" aria-hidden="true" />
        Anterior
      </Button>

      {!hideNext && (
        <Button
          type="button"
          onClick={onNext}
          disabled={isLoading}
          className="w-full sm:w-auto"
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
              {loadingLabel}
            </>
          ) : (
            <>
              {nextLabel}
              <ChevronRight className="ml-1 h-4 w-4" aria-hidden="true" />
            </>
          )}
        </Button>
      )}
    </div>
  );
}
