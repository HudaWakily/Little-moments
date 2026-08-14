import { cn } from "@/lib/utils";

interface PreviewImageProps {
  src: string;
  alt: string;
  className?: string;
  objectFit?: "cover" | "contain";
}

export function PreviewImage({
  src,
  alt,
  className,
  objectFit = "cover",
}: PreviewImageProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className={cn(
        "h-full w-full",
        objectFit === "cover" ? "object-cover" : "object-contain",
        className,
      )}
      draggable={false}
    />
  );
}
