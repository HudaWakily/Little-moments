import type { PhotoPage } from "@/src/lib/album-engine/types";
import { AlbumPageFrame } from "@/components/album/preview/album-page-frame";
import { PercentBox } from "@/components/album/preview/percent-box";
import { PreviewImage } from "@/components/album/preview/preview-image";

interface PhotoPageViewProps {
  page: PhotoPage;
}

export function PhotoPageView({ page }: PhotoPageViewProps) {
  return (
    <AlbumPageFrame>
      <div
        className="relative h-full w-full"
        style={{ backgroundColor: page.backgroundColor }}
      >
        {page.photoSlots.map((slot) => {
          if (!slot.photo) {
            return null;
          }

          return (
            <PercentBox
              key={slot.photo.id}
              x={slot.x}
              y={slot.y}
              width={slot.width}
              height={slot.height}
              className="overflow-hidden"
            >
              <PreviewImage
                src={slot.photo.url}
                alt={`Foto ${slot.photo.displayOrder + 1}`}
                objectFit={slot.objectFit}
              />
            </PercentBox>
          );
        })}

        {page.stickers.map((sticker) => (
          <PercentBox
            key={sticker.id}
            x={sticker.placement.x}
            y={sticker.placement.y}
            width={sticker.placement.width}
            className="pointer-events-none"
            style={{
              zIndex: sticker.placement.zIndex,
              transform: `rotate(${sticker.placement.rotation}deg)`,
            }}
          >
            <PreviewImage
              src={sticker.assetPath}
              alt=""
              objectFit="contain"
            />
          </PercentBox>
        ))}
      </div>
    </AlbumPageFrame>
  );
}
