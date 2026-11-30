import Image from "next/image";
import type { TechniqueShot } from "@/content/techniques";

/**
 * 核心动作演示的图片组：第一张作主图，其余以两栏错落排布。
 * 保留每张照片的原始比例，不做裁切——动作的起止与身体线条要完整。
 */
export function TechniqueGallery({
  shots,
  layout = "masonry",
}: {
  shots: TechniqueShot[];
  layout?: "masonry" | "triptych";
}) {
  const [hero, ...rest] = shots;
  if (!hero) return null;

  return (
    <div>
      <figure>
        <div className="overflow-hidden rounded-sm border border-mist/60 bg-mist/40">
          <Image
            src={hero.src}
            alt={hero.alt}
            width={hero.width}
            height={hero.height}
            sizes="(max-width: 768px) 100vw, 768px"
            className="h-auto w-full"
          />
        </div>
        <figcaption className="mt-3 text-xs leading-relaxed text-stone/70">
          {hero.caption}
        </figcaption>
      </figure>

      {rest.length > 0 && (
        <div
          className={
            layout === "triptych"
              ? "mt-8 grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-3"
              : "mt-8 columns-1 gap-4 sm:columns-2"
          }
        >
          {rest.map((shot) => (
            <figure
              key={shot.src}
              className={layout === "triptych" ? "" : "mb-4 break-inside-avoid"}
            >
              <div className="overflow-hidden rounded-sm border border-mist/60 bg-mist/40">
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  width={shot.width}
                  height={shot.height}
                  sizes={
                    layout === "triptych"
                      ? "(max-width: 640px) 100vw, 232px"
                      : "(max-width: 640px) 100vw, 372px"
                  }
                  className="h-auto w-full"
                />
              </div>
              <figcaption className="mt-2 text-xs leading-relaxed text-stone/70">
                {shot.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </div>
  );
}
