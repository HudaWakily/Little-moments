import { UPLOAD_CONFIG } from "@/src/lib/upload/types";

export async function fileToJpegBlob(file: File): Promise<Blob> {
  if (file.type === "image/jpeg") {
    return file;
  }

  return new Promise((resolve, reject) => {
    const image = new Image();
    const objectUrl = URL.createObjectURL(file);

    image.onload = () => {
      URL.revokeObjectURL(objectUrl);

      const canvas = document.createElement("canvas");
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;

      const context = canvas.getContext("2d");

      if (!context) {
        reject(new Error("Não foi possível processar a imagem."));
        return;
      }

      context.drawImage(image, 0, 0);

      canvas.toBlob(
        (blob) => {
          if (!blob) {
            reject(new Error("Não foi possível converter a imagem para JPEG."));
            return;
          }

          resolve(blob);
        },
        UPLOAD_CONFIG.contentType,
        0.92,
      );
    };

    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("Não foi possível carregar a imagem."));
    };

    image.src = objectUrl;
  });
}

export async function fileToJpegFile(file: File, targetName: string): Promise<File> {
  const blob = await fileToJpegBlob(file);

  return new File([blob], targetName, {
    type: UPLOAD_CONFIG.contentType,
    lastModified: file.lastModified,
  });
}
