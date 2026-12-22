"use client";

import { forwardRef, useEffect, useState, type ComponentPropsWithoutRef } from "react";

/** Arm this control after hydration without rerendering the whole navbar. */
export const ReadyButton = forwardRef<HTMLButtonElement, ComponentPropsWithoutRef<"button">>(
  function ReadyButton({ disabled, ...props }, ref) {
    const [ready, setReady] = useState(false);
    useEffect(() => setReady(true), []);
    return <button {...props} ref={ref} disabled={!ready || disabled} />;
  },
);
