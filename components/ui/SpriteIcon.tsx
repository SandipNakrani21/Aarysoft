import type { LucideIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { iconSpriteUrl } from "@/data/icon-sprite";

type Props = ComponentProps<"svg"> & { icon: LucideIcon; size?: number };
type GlyphProps = ComponentProps<"svg"> & { name: string; size?: number };

/** A build-validated symbol name avoids shipping an icon component to clients. */
export function SpriteGlyph({ name, size = 24, strokeWidth = 2, ...props }: GlyphProps) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" {...props}>
    <use href={`${iconSpriteUrl}#${name}`} />
  </svg>;
}

/** Shared, same-origin geometry; the accessible name belongs to the card/control. */
export function SpriteIcon({ icon: Icon, size = 24, strokeWidth = 2, ...props }: Props) {
  if (!Icon.displayName) return <Icon size={size} strokeWidth={strokeWidth} {...props} />;
  return <SpriteGlyph name={Icon.displayName} size={size} strokeWidth={strokeWidth} {...props} />;
}
