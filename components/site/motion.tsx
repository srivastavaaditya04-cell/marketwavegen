"use client";

import { MotionConfig, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const FROM = {
    up: { opacity: 0, y: 30 },
    left: { opacity: 0, x: -30 },
    right: { opacity: 0, x: 30 },
    scale: { opacity: 0, scale: 0.95 },
};

/** Slides or scales its content in once, when it scrolls into view. */
export function Reveal({ children, from = "up", delay = 0, className }: {
    children: React.ReactNode;
    from?: keyof typeof FROM;
    delay?: number;
    className?: string;
}) {
    return (
        <MotionConfig reducedMotion="user">
            <motion.div
                initial={FROM[from]}
                whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay, ease: "easeOut" }}
                className={className}
            >
                {children}
            </motion.div>
        </MotionConfig>
    );
}

type Step = { title: string; text?: string };

/** Desktop: the picture stays in place and changes while the steps scroll past. Phone: each step carries its own picture. */
export function ScrollSteps({ steps, visuals }: { steps: Step[]; visuals: React.ReactNode[] }) {
    const [active, setActive] = useState(0);
    const refs = useRef<(HTMLLIElement | null)[]>([]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => entries.forEach((e) => {
                if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.step));
            }),
            { rootMargin: "-50% 0px -50% 0px" }
        );
        refs.current.forEach((el) => el && observer.observe(el));
        return () => observer.disconnect();
    }, []);

    return (
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            <div className="hidden lg:block">
                <div className="sticky top-32 h-[min(34rem,calc(100vh-11rem))]"><VisualStack visuals={visuals} active={active} /></div>
            </div>
            <ol className="space-y-16 lg:space-y-0">
                {steps.map((s, i) => (
                    <li key={s.title} data-step={i} ref={(el) => { refs.current[i] = el; }} className="lg:min-h-[62vh] lg:flex lg:items-center">
                        <div className={cn("transition-opacity duration-500", active !== i && "lg:opacity-40")}>
                            <div className="lg:hidden aspect-[4/3] mb-8">{visuals[i]}</div>
                            <div className="flex gap-5 lg:gap-8">
                                <span aria-hidden className={cn(
                                    "w-12 h-12 lg:w-16 lg:h-16 shrink-0 rounded-xl lg:rounded-2xl border flex items-center justify-center text-xl lg:text-2xl font-black font-mono transition-all duration-500",
                                    "bg-[#efef39] border-[#efef39] text-black shadow-[0_0_30px_rgba(239,239,57,0.3)]",
                                    active !== i && "lg:bg-ink/5 lg:border-ink/10 lg:text-ink/60 lg:shadow-none"
                                )}>0{i + 1}</span>
                                <div className="pt-1 lg:pt-2">
                                    <h2 className="text-2xl lg:text-3xl font-bold text-ink mb-4 lg:mb-6 leading-tight">{s.title}</h2>
                                    <p className="text-base lg:text-xl text-ink/65 leading-relaxed font-light">{s.text}</p>
                                </div>
                            </div>
                        </div>
                    </li>
                ))}
            </ol>
        </div>
    );
}

/** Numbered cards next to a picture. The active card moves on by itself; pointing at a card selects it. */
export function CycleSteps({ steps, visuals }: { steps: Step[]; visuals: React.ReactNode[] }) {
    const [active, setActive] = useState(0);
    const [paused, setPaused] = useState(false);

    useEffect(() => {
        if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const t = setInterval(() => setActive((a) => (a + 1) % steps.length), 3200);
        return () => clearInterval(t);
    }, [paused, steps.length]);

    return (
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-center" onMouseLeave={() => setPaused(false)}>
            <ol className="space-y-4 lg:space-y-6">
                {steps.map((s, i) => (
                    <li
                        key={s.title}
                        onMouseEnter={() => { setPaused(true); setActive(i); }}
                        className={cn("glass flex gap-5 md:gap-8 items-center p-6 md:p-8 rounded-3xl md:rounded-[40px] transition-all duration-500", active === i && "glass-on lg:scale-[1.02]")}
                    >
                        <span aria-hidden className={cn(
                            "w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center shrink-0 border text-lg font-bold font-mono transition-all duration-500",
                            active === i ? "bg-[#0158e6] border-[#0158e6] text-white" : "bg-ink/5 border-ink/10 text-ink/60"
                        )}>{i + 1}</span>
                        <span className={cn("text-lg md:text-xl font-medium leading-snug transition-colors duration-500", active === i ? "text-ink" : "text-ink/70")}>{s.title}</span>
                    </li>
                ))}
            </ol>
            <div className="aspect-[4/3] lg:aspect-square w-full max-w-lg mx-auto"><VisualStack visuals={visuals} active={active} /></div>
        </div>
    );
}

function VisualStack({ visuals, active }: { visuals: React.ReactNode[]; active: number }) {
    return (
        <div className="relative w-full h-full">
            {visuals.map((v, i) => (
                <div key={i} className={cn("absolute inset-0 transition-all duration-500 ease-out", active === i ? "opacity-100 scale-100 visible" : "opacity-0 scale-[0.97] invisible")}>{v}</div>
            ))}
        </div>
    );
}

/** A result bar that grows to its value once, when it scrolls into view. */
export function GrowBar({ value, className, delay = 0 }: { value: number; className?: string; delay?: number }) {
    return (
        <MotionConfig reducedMotion="user">
            <motion.span
                aria-hidden
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, delay, ease: "easeOut" }}
                style={{ width: `${value}%`, transformOrigin: "left" }}
                className={cn("block h-full rounded-full", className)}
            />
        </MotionConfig>
    );
}

/** Steps through a picture's stages in a loop, only while it is on screen. Visitors who ask for reduced motion see the resting stage. */
export function useStages(count: number, ms: number, rest = 0) {
    const ref = useRef<HTMLDivElement>(null);
    const seen = useInView(ref, { amount: 0.2 });
    const [still, setStill] = useState(true);
    const [stage, setStage] = useState(0);
    const running = seen && !still;

    useEffect(() => {
        const q = window.matchMedia("(prefers-reduced-motion: reduce)");
        const read = () => { setStill(q.matches); if (q.matches) setStage(rest); };
        read();
        q.addEventListener("change", read);
        return () => q.removeEventListener("change", read);
    }, [rest]);

    useEffect(() => {
        if (!running) return;
        const t = setInterval(() => setStage((n) => (n + 1) % count), ms);
        return () => clearInterval(t);
    }, [running, count, ms]);

    return { ref, stage, running };
}
