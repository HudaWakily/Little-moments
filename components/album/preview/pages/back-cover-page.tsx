import type { BackCoverPage as BackCoverModel } from "@/src/lib/album-engine/types";
import { AlbumPageFrame } from "@/components/album/preview/album-page-frame";
import { PercentBox } from "@/components/album/preview/percent-box";
import { PreviewImage } from "@/components/album/preview/preview-image";

interface BackCoverPageProps {
  backCover: BackCoverModel;
}

export function BackCoverPage({ backCover }: BackCoverPageProps) {
  const { brandOverlay } = backCover;

  return (
    <AlbumPageFrame>
      <div className="relative h-full w-full">
        <PreviewImage
          src={backCover.backgroundAssetPath}
          alt=""
          className="absolute inset-0"
          objectFit="cover"
        />

        {brandOverlay?.logo && (
          <PercentBox
            x={brandOverlay.logo.x}
            y={brandOverlay.logo.y}
            width={brandOverlay.logo.width}
            className="z-10"
          >
            <PreviewImage
              src={brandOverlay.logo.assetPath}
              alt=""
              objectFit="contain"
            />
          </PercentBox>
        )}

        {brandOverlay?.brandName && (
          <PercentBox
            x={brandOverlay.brandName.x}
            y={brandOverlay.brandName.y}
            width={brandOverlay.brandName.width}
            className="z-10 text-center"
          >
            <p
              className="font-display text-[clamp(0.65rem,2.8vw,0.85rem)] font-semibold tracking-wide"
              style={{ color: brandOverlay.brandName.color }}
            >
              {brandOverlay.brandName.text}
            </p>
          </PercentBox>
        )}
      </div>
    </AlbumPageFrame>
  );
}
