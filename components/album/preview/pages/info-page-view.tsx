import type { InformationPage } from "@/src/lib/album-engine/types";
import { AlbumPageFrame } from "@/components/album/preview/album-page-frame";

interface InfoPageViewProps {
  page: InformationPage;
}

export function InfoPageView({ page }: InfoPageViewProps) {
  const { layout, fields } = page;
  const visibleFields = layout.fields.filter(
    (fieldKey) => fields[fieldKey] !== undefined,
  );

  return (
    <AlbumPageFrame>
      <div
        className="flex h-full flex-col justify-center px-[10%] py-[12%]"
        style={{
          backgroundColor: layout.backgroundColor,
          color: layout.textColor,
        }}
      >
        <div className="mb-[8%] text-center">
          <p
            className="font-display text-[clamp(0.65rem,2.5vw,0.75rem)] font-bold uppercase tracking-[0.2em]"
            style={{ color: layout.labelColor }}
          >
            Informações
          </p>
          <h2 className="mt-2 font-display text-[clamp(1.1rem,4.5vw,1.4rem)] font-extrabold leading-tight">
            {fields.childName?.value ?? "Álbum de Memórias"}
          </h2>
        </div>

        <dl className="space-y-[5%]">
          {visibleFields.map((fieldKey) => {
            const field = fields[fieldKey];

            if (!field) {
              return null;
            }

            return (
              <div
                key={fieldKey}
                className="border-b border-current/10 pb-[4%] last:border-b-0"
              >
                <dt
                  className="font-display text-[clamp(0.6rem,2.2vw,0.7rem)] font-bold uppercase tracking-wide"
                  style={{ color: layout.labelColor }}
                >
                  {field.label}
                </dt>
                <dd className="mt-1 font-sans text-[clamp(0.75rem,3vw,0.9rem)] font-medium leading-snug">
                  {field.value}
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </AlbumPageFrame>
  );
}
