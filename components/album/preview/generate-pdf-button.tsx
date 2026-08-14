"use client";

import { useState } from "react";
import { Download, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface GeneratePdfButtonProps {
  albumId: string;
  className?: string;
}

interface GeneratePdfResponse {
  token: string;
  filename: string;
  pageCount: number;
  downloadUrl: string;
}

export function GeneratePdfButton({ albumId, className }: GeneratePdfButtonProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleGenerate() {
    setIsGenerating(true);
    setError(null);

    try {
      const response = await fetch("/api/album/pdf", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ albumId }),
      });

      const payload = (await response.json()) as
        | GeneratePdfResponse
        | { error?: string };

      if (!response.ok) {
        throw new Error(
          "error" in payload && payload.error
            ? payload.error
            : "Não foi possível gerar o PDF.",
        );
      }

      const result = payload as GeneratePdfResponse;
      const downloadResponse = await fetch(result.downloadUrl);

      if (!downloadResponse.ok) {
        throw new Error("Não foi possível baixar o PDF gerado.");
      }

      const blob = await downloadResponse.blob();
      const objectUrl = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = objectUrl;
      anchor.download = result.filename;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(objectUrl);
    } catch (generationError) {
      setError(
        generationError instanceof Error
          ? generationError.message
          : "Não foi possível gerar o PDF.",
      );
    } finally {
      setIsGenerating(false);
    }
  }

  return (
    <div className={className}>
      <Button
        type="button"
        variant="primary"
        size="md"
        onClick={() => void handleGenerate()}
        disabled={isGenerating}
        className="gap-2"
      >
        {isGenerating ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        ) : (
          <Download className="h-4 w-4" aria-hidden="true" />
        )}
        {isGenerating ? "Gerando PDF..." : "Gerar PDF"}
      </Button>

      {error && (
        <p className="mt-2 text-sm text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
