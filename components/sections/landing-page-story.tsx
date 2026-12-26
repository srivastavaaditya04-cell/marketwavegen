"use client";

import { motion, useInView } from "framer-motion";
import { BarChart3, ChevronRight, ClipboardCheck, Database, Puzzle, Rocket, Target, User, type LucideIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Label } from "@/components/site/kit";
import { Reveal } from "@/components/site/motion";
import { LiveIcon, type Move } from "@/components/site/visuals";
import { cn } from "@/lib/utils";

// Moving version of the "Before: Static Landing Page / After: Hyper-Personalized Dynamic Landing Pages"
// picture from "2412 suggestion.docx". Every word is copied from that picture.
const before = ["Generic Content", "One-Size-Fits-All Message", "One-Size-Fits-All Message"];
const after = ["Industry Data", "Role & Interests", "Company Insights"];

type Item = { icon: LucideIcon; move: Move; title: string; text?: string };
const matters: Item[] = [
    { icon: Target, move: "beat", title: "Relevant Messaging Aligned to Company & Persona" },
    { icon: BarChart3, move: "ring", title: "Higher Engagement & Interaction" },
    { icon: Rocket, move: "float", title: "Increased Conversion Rate" },
];
const factors: Item[] = [
    { icon: Database, move: "beat", title: "Solid Data Quality", text: "Accurate & Up-to-Date Insights" },
    { icon: ClipboardCheck, move: "ring", title: "Meaningful Personalization", text: "Contextual & Specific Content" },
    { icon: Puzzle, move: "float", title: "Avoid Over-Complication", text: "Smooth & Consistent Execution" },
];

// Centres of the three columns, in percent
const COLS = [16.667, 50, 83.333];
const TINTS = ["#33b5ff", "#efef39", "#22c55e"];

/** A small browser window. */
function MiniPage({ children, className, style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
    return (
        <span style={style} className={cn("vis-chip block border rounded-lg md:rounded-xl overflow-hidden transition-all duration-500", className)}>
            <span className="flex gap-1 px-2 py-1.5 bg-ink/10">{[0, 1, 2].map((i) => <i key={i} className="w-1 h-1 md:w-1.5 md:h-1.5 rounded-full bg-ink/40" />)}</span>
            {children}
        </span>
    );
}

const SMALL = "h-[4.875rem] md:h-[5.5rem]";
const bar = "block rounded-full bg-ink/20";

/** The one page everybody gets. */
function SamePage() {
    return (
        <span className="block p-2 space-y-1.5">
            <span className="block h-6 md:h-8 rounded bg-ink/15" />
            <span className={cn(bar, "h-1 w-full")} />
            <span className={cn(bar, "h-1 w-2/3")} />
        </span>
    );
}

/** Three pages with a different layout and colour each. */
function OwnPage({ index }: { index: number }) {
    const tint = { backgroundColor: TINTS[index] };
    if (index === 0) return (
        <span className="block p-2 space-y-1.5">
            <span className="grid grid-cols-3 gap-1">{[0, 1, 2].map((i) => <i key={i} className="block h-4 md:h-6 rounded-sm" style={{ ...tint, opacity: 1 - i * 0.25 }} />)}</span>
            <span className={cn(bar, "h-1 w-full")} />
            <span className="block h-2 w-1/2 rounded-sm" style={tint} />
        </span>
    );
    if (index === 1) return (
        <span className="flex flex-col items-center p-2 gap-1.5">
            <span className="w-5 h-5 md:w-7 md:h-7 rounded-full flex items-center justify-center" style={tint}><User className="w-3 h-3 md:w-4 md:h-4 text-black" /></span>
            <span className={cn(bar, "h-1 w-3/4")} />
            <span className={cn(bar, "h-1 w-1/2")} />
        </span>
    );
    return (
        <span className="grid grid-cols-2 gap-1.5 p-2">
            <span className="block h-9 md:h-12 rounded-sm" style={tint} />
            <span className="space-y-1.5"><i className={cn(bar, "h-1")} /><i className={cn(bar, "h-1 w-2/3")} /><i className="block h-2 rounded-sm" style={tint} /></span>
        </span>
    );
}

/** Lines from the page above to the three columns below, with a dot travelling down each running line. */
function Branches({ on, running, colors }: { on: number[]; running: boolean; colors: string[] }) {
    return (
        <span aria-hidden className="relative block h-12 md:h-14">
            <svg viewBox="0 0 300 60" preserveAspectRatio="none" className="absolute inset-0 w-full h-full" fill="none" stroke="currentColor">
                {[50, 150, 250].map((x) => <path key={x} d={`M150 0V30H${x}V60`} vectorEffect="non-scaling-stroke" className="text-ink/25" />)}
                {on.map((i) => <path key={i} d={`M150 0V30H${50 + i * 100}V60`} vectorEffect="non-scaling-stroke" stroke={colors[i]} strokeWidth="2" />)}
            </svg>
            {running && on.map((i) => (
                <motion.i
                    key={i}
                    className="absolute w-2.5 h-2.5 -ml-[5px] -mt-[5px] rounded-full"
                    style={{ backgroundColor: colors[i], boxShadow: `0 0 12px ${colors[i]}` }}
                    initial={{ left: "50%", top: "0%" }}
                    animate={{ left: ["50%", "50%", `${COLS[i]}%`, `${COLS[i]}%`], top: ["0%", "50%", "50%", "100%"] }}
                    transition={{ duration: 1.1, ease: "linear", repeat: Infinity, repeatDelay: 0.2 }}
                />
            ))}
        </span>
    );
}

function Points({ label, items }: { label: string; items: Item[] }) {
    return (
        <Reveal className="glass rounded-3xl md:rounded-[32px] p-6 md:p-8">
            <Label className="mb-6">{label}</Label>
            <ul className="grid sm:grid-cols-3 gap-6 md:gap-8">
                {items.map((m, i) => (
                    <li key={m.title} className="group flex sm:flex-col items-center sm:items-start gap-4 md:gap-5">
                        <LiveIcon icon={m.icon} move={m.move} tone={i === 1 ? "yellow" : "cyan"} delay={i * 0.5} />
                        <div>
                            <h4 className="text-lg font-bold text-ink leading-snug">{m.title}</h4>
                            {m.text && <p className="mt-1 text-base text-ink/65">{m.text}</p>}
                        </div>
                    </li>
                ))}
            </ul>
        </Reveal>
    );
}

export function LandingPageStory() {
    const ref = useRef<HTMLDivElement>(null);
    const seen = useInView(ref, { amount: 0.2 });
    const [still, setStill] = useState(true);
    const [active, setActive] = useState(0);
    const running = seen && !still;

    useEffect(() => {
        const q = window.matchMedia("(prefers-reduced-motion: reduce)");
        const read = () => setStill(q.matches);
        read();
        q.addEventListener("change", read);
        return () => q.removeEventListener("change", read);
    }, []);

    useEffect(() => {
        if (!running) return;
        const t = setInterval(() => setActive((a) => (a + 1) % after.length), 2600);
        return () => clearInterval(t);
    }, [running]);

    return (
        <div ref={ref} className="w-full space-y-6 md:space-y-8">
            <div className="grid lg:grid-cols-2 gap-6 md:gap-8">
                {/* Before: one page, the same copy to everyone */}
                <Reveal from="left" className="h-full">
                    <div className="vis h-full rounded-3xl md:rounded-[32px] p-5 md:p-8">
                        <h3 className="text-xl md:text-2xl font-bold leading-tight mb-6 lg:min-h-[2.5em]">Before: Static Landing Page</h3>
                        <MiniPage className="w-36 md:w-44 h-[5.75rem] md:h-28 mx-auto"><SamePage /></MiniPage>
                        <p className="relative w-fit mx-auto mt-4 px-4 py-2 rounded-full bg-ink/10 text-sm md:text-base font-bold text-center">Same Landing Page For Everyone</p>
                        <Branches on={running ? [0, 1, 2] : []} running={running} colors={["#94a3b8", "#94a3b8", "#94a3b8"]} />
                        <ul className="grid grid-cols-3">
                            {before.map((b, i) => (
                                <li key={i} className="px-1.5 md:px-2 text-center">
                                    <MiniPage className={SMALL}><SamePage /></MiniPage>
                                    <User aria-hidden className="w-7 h-7 md:w-8 md:h-8 mx-auto mt-4 mb-2 text-ink/45" />
                                    <span className="block text-xs md:text-sm font-semibold leading-snug text-ink/75">{b}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </Reveal>

                {/* After: one template, a different page for each prospect in turn */}
                <Reveal from="right" delay={0.1} className="h-full">
                    <div className="vis h-full rounded-3xl md:rounded-[32px] p-5 md:p-8 !border-[#33b5ff]/50">
                        <h3 className="text-xl md:text-2xl font-bold leading-tight mb-6 lg:min-h-[2.5em]">After: Hyper-Personalized Dynamic Landing Pages</h3>
                        <MiniPage className="w-36 md:w-44 h-[5.75rem] md:h-28 mx-auto" style={{ borderColor: TINTS[active], boxShadow: `0 0 28px -6px ${TINTS[active]}` }}>
                            <span className="flex h-16 md:h-[5.25rem] items-center justify-center px-2 text-center text-xs md:text-sm font-bold leading-snug">Personalized Landing Page Template</span>
                        </MiniPage>
                        <p className="relative w-fit mx-auto mt-4 px-4 py-2 rounded-full bg-[#0158e6] text-white text-sm md:text-base font-bold text-center">Customized for Each Prospect</p>
                        <Branches key={active} on={[active]} running={running} colors={TINTS} />
                        <ul className="grid grid-cols-3">
                            {after.map((a, i) => (
                                <li key={a} className="relative px-1.5 md:px-2 text-center">
                                    <MiniPage
                                        className={cn(SMALL, active === i ? "scale-105" : "opacity-60")}
                                        style={active === i ? { borderColor: TINTS[i], boxShadow: `0 0 28px -6px ${TINTS[i]}` } : undefined}
                                    ><OwnPage index={i} /></MiniPage>
                                    {i < 2 && <ChevronRight aria-hidden className="absolute -right-2 top-7 md:top-9 w-4 h-4 text-ink/60" />}
                                    <User aria-hidden className={cn("w-7 h-7 md:w-8 md:h-8 mx-auto mt-4 mb-2 transition-colors duration-500", active === i ? "text-brand-cyan" : "text-ink/45")} />
                                    <span className={cn("block text-xs md:text-sm font-semibold leading-snug transition-colors duration-500", active === i ? "text-ink" : "text-ink/75")}>{a}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </Reveal>
            </div>
            <div className="grid lg:grid-cols-2 gap-6 md:gap-8">
                <Points label="Why This Matters" items={matters} />
                <Points label="Key Success Factors" items={factors} />
            </div>
        </div>
    );
}
