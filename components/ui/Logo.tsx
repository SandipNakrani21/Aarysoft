import { staticImages } from "@/data/static-images";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site-config";

// Responsive asset attributes are generated once during the build.

/** Brand lockup, linked home. */
export function Logo({
  variant = "full",
  className,
  imageClassName,
  href = "/",
  priority = false,
  onDark = false,
}: {
  /** Header lockup only: swap "TECHNOLOGIES" to white over a dark ground. */
  onDark?: boolean;
  variant?: "full" | "header";
  className?: string;
  /** Sets the drawn height; width follows the artwork's own proportions. */
  imageClassName?: string;
  href?: string;
  priority?: boolean;
}) {


  const imageClass = cn(
    /* object-contain keeps the artwork's shape if a narrow column clamps the width. */
    "w-auto max-w-full object-contain transition-[scale,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]",
    imageClassName ?? "h-8",
  );

  /*
   * The header's two versions are stacked and cross-faded rather than
   * swapped by `src`, so the change of ground never shows a blank frame
   * while the other file loads.
   */
  if (variant === "header") {
    return (
      <Link
        href={href}
        prefetch={false}
        className={cn("group relative inline-flex items-center rounded-[var(--radius-sm)]", className)}
        aria-label={`${site.name} — home`}
      >
        <img
          {...staticImages.headerDark}
          loading={priority && !onDark ? undefined : "lazy"}
          className={cn(imageClass, onDark && "opacity-0")}
        />
        <img
          {...staticImages.headerLight}
          loading={priority && onDark ? undefined : "lazy"}
          className={cn(imageClass, "absolute left-0 top-1/2 -translate-y-1/2", !onDark && "opacity-0")}
        />
      </Link>
    );
  }

  return (
    <Link
      href={href}
      prefetch={false}
      className={cn("group inline-flex items-center rounded-[var(--radius-sm)]", className)}
      aria-label={`${site.name} — home`}
    >
      <img
        {...staticImages.footer}
        loading={priority ? undefined : "lazy"}
        className={cn(
          /* object-contain keeps the artwork's shape if a narrow column clamps the width. */
          "w-auto max-w-full object-contain transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]",
          imageClassName ?? "h-8",
        )}
      />
    </Link>
  );
}
