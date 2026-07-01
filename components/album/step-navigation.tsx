import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { AlbumFormStep } from "@/types";

interface StepNavigationProps {
  currentStep: AlbumFormStep;
  onPrevious: () => void;
  onNext: () => void;
}

export function StepNavigation({
  currentStep,
  onPrevious,
  onNext,
}: StepNavigationProps) {
  const isLastStep = currentStep === 2;

  return (
    <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
      <Button
        type="button"
        variant="outline"
        onClick={onPrevious}
        className="w-full sm:w-auto"
      >
        <ChevronLeft className="mr-1 h-4 w-4" aria-hidden="true" />
        Anterior
      </Button>

      {!isLastStep && (
        <Button
          type="button"
          onClick={onNext}
          className="w-full sm:w-auto"
        >
          Próximo
          <ChevronRight className="ml-1 h-4 w-4" aria-hidden="true" />
        </Button>
      )}
    </div>
  );
}
