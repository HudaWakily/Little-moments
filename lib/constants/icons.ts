import { ImageUp, Palette, BookHeart, type LucideIcon } from "lucide-react";
import type { FeatureIcon } from "@/types";

export const FEATURE_ICONS: Record<FeatureIcon, LucideIcon> = {
  upload: ImageUp,
  palette: Palette,
  document: BookHeart,
};
