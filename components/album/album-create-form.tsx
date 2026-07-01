"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/layout/container";
import { SelectedThemeBanner } from "@/components/album/selected-theme-banner";
import { StepIndicator } from "@/components/album/step-indicator";
import { StepNavigation } from "@/components/album/step-navigation";
import { AlbumInfoStep } from "@/components/album/steps/album-info-step";
import { PhotoUploadStep } from "@/components/album/steps/photo-upload-step";
import {
  albumFormSchema,
  albumInfoStepSchema,
  type AlbumFormValues,
} from "@/lib/album/album-form-schema";
import { cn } from "@/lib/utils";
import type { AlbumFormStep, Theme } from "@/types";

interface AlbumCreateFormProps {
  theme: Theme;
}

function createDefaultValues(theme: Theme): AlbumFormValues {
  return {
    childName: "",
    birthDate: "",
    albumTitle: theme.defaultTitle,
    photos: [],
  };
}

export function AlbumCreateForm({ theme }: AlbumCreateFormProps) {
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const [currentStep, setCurrentStep] = useState<AlbumFormStep>(1);

  const form = useForm<AlbumFormValues>({
    resolver: zodResolver(albumFormSchema),
    defaultValues: createDefaultValues(theme),
    mode: "onSubmit",
  });

  function handlePrevious() {
    if (currentStep === 1) {
      router.push("/themes");
      return;
    }

    setCurrentStep(1);
  }

  async function handleNext() {
    if (currentStep === 1) {
      const values = form.getValues();
      const result = albumInfoStepSchema.safeParse(values);

      if (!result.success) {
        result.error.issues.forEach((issue) => {
          const field = issue.path[0] as keyof AlbumFormValues;
          form.setError(field, { message: issue.message });
        });
        return;
      }

      setCurrentStep(2);
    }
  }

  const stepTransition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <FormProvider {...form}>
      <Container className="py-12 sm:py-16">
        <div
          className={cn(
            "mx-auto",
            currentStep === 1 ? "max-w-xl" : "max-w-4xl",
          )}
        >
          <div className="text-center">
            <SelectedThemeBanner theme={theme} />
            <h1 className="mt-6 font-display text-3xl font-extrabold tracking-tight text-brand-text sm:text-4xl">
              Criar Álbum de Memórias
            </h1>
            <p className="mt-3 text-brand-muted">
              {currentStep === 1
                ? "Preencha as informações para começar seu álbum especial."
                : "Adicione as fotos que vão compor seu álbum."}
            </p>
          </div>

          <div className="mt-10">
            <StepIndicator currentStep={currentStep} />
          </div>

          <div className="mt-10 rounded-3xl border border-brand-border/80 bg-brand-surface p-6 shadow-sm shadow-brand-border/50 sm:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -16 }}
                transition={stepTransition}
              >
                {currentStep === 1 ? <AlbumInfoStep /> : <PhotoUploadStep />}
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 border-t border-brand-border/60 pt-8">
              <StepNavigation
                currentStep={currentStep}
                onPrevious={handlePrevious}
                onNext={handleNext}
              />
            </div>
          </div>
        </div>
      </Container>
    </FormProvider>
  );
}
