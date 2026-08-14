import type { FrontCoverPage as FrontCoverModel } from "@/src/lib/album-engine/types";
import { AlbumPageFrame } from "@/components/album/preview/album-page-frame";
import { CoverPhotoFrame } from "@/components/album/preview/cover-photo-frame";
import { PercentBox } from "@/components/album/preview/percent-box";
import { PreviewImage } from "@/components/album/preview/preview-image";

interface FrontCoverPageProps {
  cover: FrontCoverModel;
}

export function FrontCoverPage({ cover }: FrontCoverPageProps) {
  return (
    <AlbumPageFrame>
      <div className="relative h-full w-full">
        <PreviewImage
          src={cover.backgroundAssetPath}
          alt=""
          className="absolute inset-0"
          objectFit="cover"
        />

        {cover.photoFrame && cover.coverPhoto && (
          <PercentBox
            x={cover.photoFrame.x}
            y={cover.photoFrame.y}
            width={cover.photoFrame.width}
            height={cover.photoFrame.height}
            className="z-10"
          >
            <CoverPhotoFrame frame={cover.photoFrame}>
              <PreviewImage
                src={cover.coverPhoto.url}
                alt={`Foto de capa de ${cover.childName}`}
              />
            </CoverPhotoFrame>
          </PercentBox>
        )}

        <PercentBox
          x={cover.childNamePlacement.x}
          y={cover.childNamePlacement.y}
          width={cover.childNamePlacement.width}
          className="z-20 text-center"
        >
          <p
            className="font-album-child-name text-[clamp(1.05rem,4.8vw,1.45rem)] font-normal leading-tight tracking-wide"
            style={{ color: cover.childNamePlacement.color }}
          >
            {cover.childName}
          </p>
        </PercentBox>
      </div>
    </AlbumPageFrame>
  );
}
