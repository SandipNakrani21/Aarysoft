import Image from "next/image";
import { cn } from "@/lib/utils";

/** Scene photo for a demonstration platform, with the shared hover zoom. */
export function ProjectPhoto({ slug, className, sizes = "(min-width: 1024px) 48vw, 95vw" }: { slug: string; className?: string; sizes?: string }) {
  return (
    <div className={cn("relative aspect-[16/10] w-full overflow-hidden card-shape", className)}>
      <Image
        src={`/work/showcase-scenes/${slug}.webp`}
        alt=""
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
      />
    </div>
  );
}
