import type { PhotoFrameRender } from "@/src/lib/album-engine/types";
import { cn } from "@/lib/utils";

interface CoverPhotoFrameProps {
  frame: PhotoFrameRender;
  children: React.ReactNode;
  className?: string;
}

export function CoverPhotoFrame({
  frame,
  children,
  className,
}: CoverPhotoFrameProps) {
  return (
    <div
      className={cn(
        "h-full w-full overflow-hidden shadow-lg ring-2 ring-white/90",
        className,
      )}
      style={frame.presentation}
    >
      {children}
    </div>
  );
}
