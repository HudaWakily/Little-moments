"use client";

import { useRef, useState } from "react";
import { UploadCloud } from "lucide-react";
import { cn } from "@/lib/utils";
import { PHOTO_UPLOAD } from "@/lib/album/photo-upload-config";

interface PhotoDropzoneProps {
  onFilesSelected: (files: File[]) => void;
  disabled?: boolean;
}

export function PhotoDropzone({ onFilesSelected, disabled }: PhotoDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragActive, setIsDragActive] = useState(false);

  function handleFiles(fileList: FileList | null) {
    if (!fileList || disabled) return;
    onFilesSelected(Array.from(fileList));
  }

  function handleDragOver(event: React.DragEvent<HTMLButtonElement>) {
    event.preventDefault();
    if (!disabled) setIsDragActive(true);
  }

  function handleDragLeave() {
    setIsDragActive(false);
  }

  function handleDrop(event: React.DragEvent<HTMLButtonElement>) {
    event.preventDefault();
    setIsDragActive(false);
    if (disabled) return;
    handleFiles(event.dataTransfer.files);
  }

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept={PHOTO_UPLOAD.acceptAttribute}
        multiple
        className="sr-only"
        disabled={disabled}
        onChange={(event) => {
          handleFiles(event.target.files);
          event.target.value = "";
        }}
      />

      <button
        type="button"
        disabled={disabled}
        onClick={() => inputRef.current?.click()}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={cn(
          "w-full rounded-3xl border-2 border-dashed px-6 py-8 text-center transition-all duration-300 ease-out",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2",
          disabled && "cursor-not-allowed opacity-60",
          isDragActive
            ? "border-brand-primary bg-brand-primary/10 shadow-md shadow-brand-primary/10"
            : "border-brand-border bg-brand-surface hover:border-brand-primary/50 hover:bg-brand-primary/5 hover:shadow-sm",
        )}
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-primary/15 text-brand-primary">
          <UploadCloud
            className={cn("h-7 w-7 transition-transform duration-300", isDragActive && "scale-110")}
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </div>
        <p className="mt-4 font-display text-lg font-bold text-brand-text">
          {isDragActive ? "Solte as fotos aqui" : "Arraste ou clique para enviar"}
        </p>
        <p className="mt-2 text-sm text-brand-muted">
          JPG, PNG ou WEBP · até {PHOTO_UPLOAD.maxSizeLabel} por foto · máximo{" "}
          {PHOTO_UPLOAD.maxFiles} fotos
        </p>
      </button>
    </>
  );
}
