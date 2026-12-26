"use client";

import Image from "next/image";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { BarChart3, ClipboardCheck, Database, Lock, Puzzle, Rocket, Target, type LucideIcon } from "lucide-react";
import { Label } from "@/components/site/kit";
import { Reveal, useStages } from "@/components/site/motion";
import { LiveIcon, type Move } from "@/components/site/visuals";
import { cn } from "@/lib/utils";

// Realistic, moving version of the "Before: Static Landing Page / After: Hyper-Personalized Dynamic Landing
// Pages" picture from "2412 suggestion.docx". The words are copied from that picture, and the words on the
// small pages from the "Before vs After" picture in the same document.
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

const photo = (name: string) => `/images/solutions/landing/${name}.webp`;

type Page = { own?: boolean; photo: string; hello?: string; title: string; cta: string };
const generic: Page = { photo: "generic", title: "Boost Your Business Efficiency With Our Solution", cta: "Get Started" };
const template: Page = { own: true, photo: "hero", title: "Personalized Landing Page Template", cta: "Get Your Demo" };
const personal: Page[] = [
    { own: true, photo: "cloud", title: "Streamline Cloud Infrastructure", cta: "Get Your Demo" },
    { own: true, photo: "hero", hello: "Hi John,", title: "Why This Matters for IT Leaders", cta: "Get Your Demo" },
    { own: true, photo: "building", title: "Unlock New Efficiency for Acme Solutions", cta: "Get Your Demo" },
];

/** A web page in a browser window. Sizes are in em and follow its own width, like a scaled screenshot. */
function WebPage({ page, editing }: { page: Page; editing?: boolean }) {
    const red = page.own ? "bg-[#c4261d]" : "bg-[#475569]";
    const frame = editing && <i className="absolute -inset-[0.35em] border-[0.13em] border-[#0d6efd] a-blink" />;
    return (
        <span className="block w-full [container-type:inline-size] text-left">
            <span style={{ fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif' }} className="block text-[4.545cqw] rounded-[0.5em] overflow-hidden bg-white text-[#1b2430] ring-1 ring-black/15 shadow-[0_1.2em_2.4em_-0.8em_rgba(0,0,0,0.55)]">
                <span className="relative h-[1.5em] bg-[#f1f1f3] border-b border-black/10 flex items-center gap-[0.3em] px-[0.6em]">
                    {["#ff5f57", "#febc2e", "#28c840"].map((c) => <i key={c} className="w-[0.45em] h-[0.45em] rounded-full" style={{ backgroundColor: c }} />)}
                    <span className="absolute left-1/2 -translate-x-1/2 w-[9.5em] h-[1em] rounded-[0.25em] bg-white border border-black/10 flex items-center justify-center"><Lock className="w-[0.55em] h-[0.55em] text-[#4b5563]" strokeWidth={2.5} /></span>
                </span>
                <span className="h-[2.4em] flex items-center justify-between px-[0.9em]">
                    {page.own
                        ? <span className="flex items-center gap-[0.25em] text-[0.95em]"><b className="text-[1.3em] leading-none font-black italic text-[#c4261d]">A</b><span><b>Acme</b> Solutions</span></span>
                        : <b className="text-[0.95em] text-[#334155]">Company Inc.</b>}
                    <span className={cn("text-[0.7em] text-white font-medium px-[0.8em] py-[0.4em] rounded-[0.2em]", red)}>{page.cta}</span>
                </span>
                <span className="relative block h-[11em] bg-[#cbd5e1]">
                    <Image src={photo(page.photo)} alt="" fill sizes="(min-width: 1024px) 18rem, 60vw" className={cn("object-cover object-[100%_12%]", !page.own && "grayscale-[0.4]")} />
                    <span className="absolute inset-0 bg-gradient-to-r from-white via-white/90 via-50% to-transparent to-90%" />
                    <span className="absolute left-[0.9em] top-1/2 -translate-y-1/2 w-[14.5em]">
                        {frame}
                        {page.hello && <span className="block text-[1.05em] mb-[0.2em]">{page.hello}</span>}
                        <b className={cn("block text-[1.7em] leading-[1.13] tracking-[-0.025em]", !page.own && "text-[#334155]")}>{page.title}</b>
                    </span>
                </span>
                <span className="h-[3.1em] bg-[#16233a] grid grid-cols-[1fr_1fr_auto] items-center gap-[0.5em] px-[0.9em]">
                    {(page.hello ? ["John Smith", "acmesolutions.com"] : ["Name", "Email"]).map((v) => <span key={v} className="h-[1.7em] rounded-[0.15em] bg-white flex items-center px-[0.5em]"><span className={cn("text-[0.62em]", page.hello ? "text-[#1b2430]" : "text-[#94a3b8]")}>{v}</span></span>)}
                    <span className={cn("h-[1.7em] px-[0.6em] rounded-[0.15em] flex items-center text-white", page.own ? "bg-[#c4261d]" : "bg-[#64748b]")}><b className="text-[0.62em]">{page.own ? "Book Your Demo" : "Get Started"}</b></span>
                </span>
            </span>
        </span>
    );
}

/** Thin lines from the page above to the three people below. */
function Branches() {
    return (
        <svg aria-hidden viewBox="0 0 300 60" preserveAspectRatio="none" className="block w-full h-10 md:h-12 text-ink/30" fill="none" stroke="currentColor">
            {[50, 150, 250].map((x) => <path key={x} d={`M150 0V30H${x}V60`} vectorEffect="non-scaling-stroke" />)}
        </svg>
    );
}

/** One person, and the page that arrives for them. With `own`, the copy turns into their own page once it lands. */
function Visitor({ person, label, arrived, own }: { person: number; label: string; arrived: boolean; own?: Page }) {
    return (
        <li className="px-1.5 md:px-2 text-center">
            <span aria-hidden className="relative block aspect-[22/18]">
                <span className="absolute inset-0 rounded-md border border-dashed border-ink/20" />
                <AnimatePresence>
                    {arrived && (
                        <motion.span key="page" initial={{ opacity: 0, y: "-85%", scale: 1.25 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7, ease: [0.3, 0, 0.2, 1] }} className="absolute inset-0 z-10">
                            <WebPage page={generic} />
                            {own && <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.75, duration: 0.45 }} className="absolute inset-0"><WebPage page={own} /></motion.span>}
                        </motion.span>
                    )}
                </AnimatePresence>
            </span>
            <Image src={photo(`person-${person}`)} alt="" width={160} height={160} className="relative z-20 w-12 h-12 md:w-16 md:h-16 mx-auto mt-4 mb-2.5 rounded-full object-cover ring-2 ring-white/80" />
            <span className="block text-xs md:text-sm font-semibold leading-snug text-ink/80">{label}</span>
        </li>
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
    // 0 nothing sent yet; 1 the same page reaches everyone (before) and the first person (after); 2 and 3 the others; then hold
    const { ref, stage } = useStages(9, 1400, 8);

    return (
        <MotionConfig reducedMotion="user">
            <div ref={ref} className="w-full space-y-6 md:space-y-8">
                <div className="grid lg:grid-cols-2 gap-6 md:gap-8">
                    <Reveal from="left" className="h-full">
                        <div className="vis h-full rounded-3xl md:rounded-[32px] p-5 md:p-8">
                            <h3 className="text-xl md:text-2xl font-bold leading-tight mb-6 lg:min-h-[2.5em]">Before: Static Landing Page</h3>
                            <div aria-hidden className="w-[62%] max-w-[18rem] mx-auto"><WebPage page={generic} /></div>
                            <p className="mt-5 text-base md:text-lg font-bold text-center">Same Landing Page For Everyone</p>
                            <Branches />
                            <ul className="grid grid-cols-3">{before.map((b, i) => <Visitor key={i} person={i + 1} label={b} arrived={stage > 0} />)}</ul>
                        </div>
                    </Reveal>
                    <Reveal from="right" delay={0.1} className="h-full">
                        <div className="vis h-full rounded-3xl md:rounded-[32px] p-5 md:p-8 !border-[#33b5ff]/50">
                            <h3 className="text-xl md:text-2xl font-bold leading-tight mb-6 lg:min-h-[2.5em]">After: Hyper-Personalized Dynamic Landing Pages</h3>
                            <div className="w-[62%] max-w-[18rem] mx-auto"><WebPage page={template} editing /></div>
                            <p className="mt-5 text-base md:text-lg font-bold text-center">Customized for Each Prospect</p>
                            <Branches />
                            <ul className="grid grid-cols-3">{after.map((a, i) => <Visitor key={a} person={i + 1} label={a} arrived={stage > i} own={personal[i]} />)}</ul>
                        </div>
                    </Reveal>
                </div>
                <div className="grid lg:grid-cols-2 gap-6 md:gap-8">
                    <Points label="Why This Matters" items={matters} />
                    <Points label="Key Success Factors" items={factors} />
                </div>
            </div>
        </MotionConfig>
    );
}
