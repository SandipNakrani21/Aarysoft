"use client";

import { useRouter } from "next/navigation";
import { ArrowIcon, ButtonLink } from "./Button";
import { cn } from "@/lib/utils";

/** Stable action wording; movement is confined to the shared arrow and outline.
 * The destination loads on hover or focus rather than during page startup. */
export function TypewriterButton({ href = "/contact", variant = "primary", size = "md", className }: {
  href?: string; variant?: "primary" | "onDark"; size?: "md" | "lg"; className?: string;
}) {
  const router = useRouter();
  const warm = () => router.prefetch(href);
  return <ButtonLink href={href} prefetch={false} onPointerEnter={warm} onFocus={warm} variant={variant} size={size} className={cn("justify-between!", className ?? "w-[12rem] lg:w-[11rem] lg:px-6")}>
    <span className="font-semibold uppercase text-[1rem]">Let&apos;s Talk</span><ArrowIcon />
  </ButtonLink>;
}
