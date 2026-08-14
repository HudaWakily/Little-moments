"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/layout/container";
import { AlbumSessionProvider, useAlbumSession } from "@/components/album/album-session-provider";
import { SelectedThemeBanner } from "@/components/album/selected-theme-banner";
import { StepIndicator } from "@/components/album/step-indicator";
import { StepNavigation } from "@/components/album/step-navigation";
import { AlbumInfoStep } from "@/components/album/steps/album-info-step";
import { CoverSelectionStep } from "@/components/album/steps/cover-selection-step";
import { PhotoUploadStep } from "@/components/album/steps/photo-upload-step";
import { UploadProgressPanel } from "@/components/album/upload/upload-progress-panel";
import {
  validateCoverSelection,
  validatePhotosStep,
} from "@/lib/album/cover-photo-selection";
import {
  albumFormSchema,
  albumInfoStepSchema,
  mapFormValuesToCreateAlbumInput,
  type AlbumFormValues,
} from "@/lib/album/album-form-schema";
import { cn } from "@/lib/utils";
import { createAlbum, updateAlbum } from "@/src/lib/albums";
import {
  uploadAlbumImages,
  type UploadProgress,
} from "@/src/lib/upload";
import type { AlbumFormStep, Theme } from "@/types";

interface AlbumCreateFormProps {
  theme: Theme;
}

const STEP_DESCRIPTIONS: Record<AlbumFormStep, string> = {
  1: "Preencha as informações para começar seu álbum especial.",
  2: "Adicione as fotos que vão compor seu Álbum de Memórias.",
  3: "Escolha qual foto será a capa do seu álbum.",
};

const INITIAL_UPLOAD_PROGRESS: UploadProgress = {
  status: "idle",
  current: 0,
  total: 0,
  percentage: 0,
  currentLabel: "",
};

function createDefaultValues(theme: Theme): AlbumFormValues {
  return {
    childName: "",
    birthDate: "",
    birthPlace: "",
    motherName: "",
    currentAge: "",
    albumTitle: theme.defaultTitle,
    photos: [],
    coverPhotoId: "",
  };
}

function AlbumCreateFormContent({ theme }: AlbumCreateFormProps) {
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const [currentStep, setCurrentStep] = useState<AlbumFormStep>(1);
  const [stepError, setStepError] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] =
    useState<UploadProgress>(INITIAL_UPLOAD_PROGRESS);
  const { albumId, setAlbumId, isSaving, setIsSaving, saveError, setSaveError } =
    useAlbumSession();

  const form = useForm<AlbumFormValues>({
    resolver: zodResolver(albumFormSchema),
    defaultValues: createDefaultValues(theme),
    mode: "onSubmit",
  });

  function handlePrevious() {
    if (isUploading) {
      return;
    }

    setStepError(null);

    if (currentStep === 1) {
      router.push("/themes");
      return;
    }

    setSaveError(null);
    setCurrentStep((previous) => (previous - 1) as AlbumFormStep);
  }

  async function handleNext() {
    setStepError(null);
    const values = form.getValues();

    if (currentStep === 1) {
      const result = albumInfoStepSchema.safeParse(values);

      if (!result.success) {
        result.error.issues.forEach((issue) => {
          const field = issue.path[0] as keyof AlbumFormValues;
          form.setError(field, { message: issue.message });
        });
        return;
      }

      setIsSaving(true);
      setSaveError(null);

      const payload = mapFormValuesToCreateAlbumInput(result.data, theme.id);

      const persistenceResult = albumId
        ? await updateAlbum(albumId, payload)
        : await createAlbum(payload);

      setIsSaving(false);

      if (persistenceResult.error) {
        setSaveError(persistenceResult.error);
        return;
      }

      if (!albumId && persistenceResult.data && "id" in persistenceResult.data) {
        setAlbumId(persistenceResult.data.id);
      }

      setCurrentStep(2);
      return;
    }

    if (currentStep === 2) {
      const photosError = validatePhotosStep(values.photos);

      if (photosError) {
        setStepError(photosError);
        return;
      }

      setCurrentStep(3);
      return;
    }

    if (currentStep === 3) {
      const coverError = validateCoverSelection(values.coverPhotoId, values.photos);

      if (coverError) {
        form.setError("coverPhotoId", { message: coverError });
        setStepError(coverError);
        return;
      }

      if (!albumId) {
        setStepError("Álbum não encontrado. Volte e tente novamente.");
        return;
      }

      setIsUploading(true);
      setSaveError(null);
      setStepError(null);
      setUploadProgress(INITIAL_UPLOAD_PROGRESS);

      const uploadResult = await uploadAlbumImages({
        albumId,
        photos: values.photos,
        coverPhotoId: values.coverPhotoId!,
        onProgress: setUploadProgress,
      });

      setIsUploading(false);

      if (!uploadResult.success) {
        setStepError(uploadResult.error);
        return;
      }

      router.push(`/album/preview?album=${albumId}`);
    }
  }

  const stepTransition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const };

  const displayError = saveError ?? stepError;
  const isLoading = isSaving || isUploading;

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
              {STEP_DESCRIPTIONS[currentStep]}
            </p>
          </div>

          <div className="mt-10">
            <StepIndicator currentStep={currentStep} />
          </div>

          <div className="mt-10 rounded-3xl border border-brand-border/80 bg-brand-surface p-6 shadow-sm shadow-brand-border/50 sm:p-8">
            {isUploading && uploadProgress.status !== "idle" && (
              <div className="mb-6">
                <UploadProgressPanel progress={uploadProgress} />
              </div>
            )}

            <AnimatePresence mode="wait">
              {!isUploading && (
                <motion.div
                  key={currentStep}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -16 }}
                  transition={stepTransition}
                >
                  {currentStep === 1 && <AlbumInfoStep />}
                  {currentStep === 2 && <PhotoUploadStep />}
                  {currentStep === 3 && <CoverSelectionStep />}
                </motion.div>
              )}
            </AnimatePresence>

            {displayError && (
              <div
                className="mt-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600"
                role="alert"
              >
                {displayError}
              </div>
            )}

            <div className="mt-8 border-t border-brand-border/60 pt-8">
              <StepNavigation
                onPrevious={handlePrevious}
                onNext={handleNext}
                isLoading={isLoading}
                loadingLabel={isUploading ? "Enviando fotos..." : "Salvando..."}
                nextLabel={currentStep === 3 ? "Enviar fotos" : "Próximo"}
              />
            </div>
          </div>
        </div>
      </Container>
    </FormProvider>
  );
}

export function AlbumCreateForm({ theme }: AlbumCreateFormProps) {
  return (
    <AlbumSessionProvider>
      <AlbumCreateFormContent theme={theme} />
    </AlbumSessionProvider>
  );
}
