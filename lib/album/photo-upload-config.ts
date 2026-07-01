export const PHOTO_UPLOAD = {
  maxFiles: 30,
  maxSizeBytes: 10 * 1024 * 1024,
  maxSizeLabel: "10 MB",
  acceptedMimeTypes: ["image/jpeg", "image/png", "image/webp"] as const,
  acceptAttribute: "image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp",
} as const;

export const PHOTO_UPLOAD_MESSAGES = {
  maxFilesReached: "Você já atingiu o limite de 30 fotos.",
  maxFilesExceeded: (remaining: number) =>
    `Você só pode adicionar mais ${remaining} foto${remaining === 1 ? "" : "s"}.`,
  fileTooLarge: (name: string) =>
    `${name}: O arquivo excede o tamanho máximo de 10 MB.`,
  invalidFormat: (name: string) =>
    `${name}: Formato não suportado. Use JPG, PNG ou WEBP.`,
  minPhotos: "Adicione pelo menos uma foto para continuar.",
} as const;
