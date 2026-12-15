import Image from "next/image";
import { Seal } from "@/components/brand/Logo";
import { GradientField, type GradientPreset } from "@/components/visual/GradientField";
import type { BlogPost } from "@/lib/blog";

const PRESETS: GradientPreset[] = ["canopy", "dawn", "dusk", "meadow", "ember"];

/* A stable preset per post, so a post without a cover always gets the same field. */
export function presetFor(slug: string): GradientPreset {
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  return PRESETS[h % PRESETS.length];
}

/* A post's cover image at its own shape, so no cover is cropped, or a still colour field
   with the seal, at the 1200x630 link-preview shape, when it has none. Leaflet records no
   cover dimensions: width and height only reserve space until the image loads. */
export function PostCover({
  post,
  sizes,
  priority,
  className = "",
}: {
  post: Pick<BlogPost, "slug" | "image">;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  if (post.image) {
    return (
      <Image
        src={post.image}
        alt=""
        width={1200}
        height={630}
        priority={priority}
        sizes={sizes}
        className={`block h-auto w-full ${className}`}
      />
    );
  }
  const preset = presetFor(post.slug);
  const light = preset === "dawn" || preset === "meadow";
  return (
    <div className={`relative aspect-[1200/630] w-full ${className}`} aria-hidden>
      <GradientField preset={preset} still seed={post.slug.length} />
      <Seal
        className={`absolute left-1/2 top-1/2 w-[58%] max-w-[360px] -translate-x-1/2 -translate-y-1/2 ${
          light ? "text-ink/[0.08]" : "text-white/[0.16]"
        }`}
        layers={3}
      />
    </div>
  );
}
