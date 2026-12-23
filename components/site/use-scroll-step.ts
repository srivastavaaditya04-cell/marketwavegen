"use client";

import { useMotionValueEvent, useScroll } from "framer-motion";
import { useRef, useState } from "react";

type Offset = NonNullable<Parameters<typeof useScroll>[0]>["offset"];

/** Which of `count` items is lit as the block scrolls past, from `minWidth` up. Null outside the block. */
export function useScrollStep<T extends HTMLElement>(count: number, minWidth: number, offset: Offset = ["start center", "end center"]) {
    const ref = useRef<T>(null);
    const [step, setStep] = useState<number | null>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset });
    useMotionValueEvent(scrollYProgress, "change", (p) => {
        const on = window.innerWidth >= minWidth && p > 0 && p < 1;
        setStep(on ? Math.min(count - 1, Math.floor(p * count)) : null);
    });
    return [ref, step] as const;
}
