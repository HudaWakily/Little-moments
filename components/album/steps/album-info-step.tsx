"use client";

import { useFormContext } from "react-hook-form";
import { FormField } from "@/components/ui/form-field";
import type { AlbumFormValues } from "@/lib/album/album-form-schema";

export function AlbumInfoStep() {
  const {
    register,
    formState: { errors },
  } = useFormContext<AlbumFormValues>();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-brand-text sm:text-3xl">
          Informações do álbum
        </h2>
        <p className="mt-2 text-brand-muted">
          Conte-nos um pouco sobre quem vai brilhar neste Álbum de Memórias.
        </p>
      </div>

      <FormField
        label="Nome da criança"
        required
        placeholder="Ex.: Sofia"
        error={errors.childName?.message}
        {...register("childName")}
      />

      <FormField
        label="Data de nascimento"
        type="date"
        error={errors.birthDate?.message}
        {...register("birthDate")}
      />

      <FormField
        label="Título do álbum"
        placeholder="Ex.: Memórias da Praia"
        error={errors.albumTitle?.message}
        {...register("albumTitle")}
      />
    </div>
  );
}
