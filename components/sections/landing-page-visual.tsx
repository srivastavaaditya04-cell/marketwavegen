"use client";

import Image from "next/image";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { Check, FileText, Lock, MousePointer2 } from "lucide-react";
import { useStages } from "@/components/site/motion";
import { cn } from "@/lib/utils";

// A real-looking landing page being made, in four stages. The captions are lines from the text beside it; the
// words on the page are from the "Before vs After" picture in "2412 suggestion.docx".
// Sizes are in em and follow the width of the picture, so it looks the same on phone, tablet and desktop.
const captions = [
    "Dynamic landing pages tailored by company, industry, role, and intent",
    "Personalized headlines, messaging, proof points, and recommendations",
    "Secure content access after 5-digit OTP verification",
    "Landing page clicks tracking, engagement scoring, and lead prioritization",
];
const benefits = {
    generic: [["Save Time", "Streamline operations and improve productivity"], ["Increase ROI", "Boost your return on investment effectively"], ["Drive Growth", "Expand your business with our solution."]],
    own: [
        ["Streamline Cloud Infrastructure", "Integrate and manage all cloud applications seamlessly.", "cloud"],
        ["Improve DevOps Agility", "Accelerate your development lifecycle and deployment.", "devops"],
        ["Reduce IT Costs", "Optimize your cloud spend and cut unnecessary costs.", "costs"],
    ],
};
const code = [4, 8, 2, 6, 1];
const photo = (name: string) => `/images/solutions/landing/${name}.webp`;

const TICK = 1000;
const LENGTHS = [5, 5, 8, 5]; // ticks in each stage
const STARTS = LENGTHS.map((_, i) => LENGTHS.slice(0, i).reduce((a, b) => a + b, 0));
const TOTAL = LENGTHS.reduce((a, b) => a + b, 0);
// How far the page has scrolled: to the proof points, then to the asset with its form
const PROOF = "-21em";
const ASSET = "-57em";
const fields = [["Name", "John Smith"], ["Email", "john@acmesolutions.com"], ["Company Name", "Acme Solutions"]];
// Where the editor's pointer rests at each tick of the first stage
const POINTER = [["70%", "60%"], ["22%", "13%"], ["74%", "44%"], ["40%", "50%"], ["86%", "85%"]];
// The visitor's pointer while they fill in the form, press Download, and open the asset
const FORM_POINTER = [["58%", "22%"], ["62%", "30%"], ["74%", "61%"], ["74%", "61%"], ["66%", "76%"], ["66%", "76%"], ["76%", "86%"], ["76%", "86%"]];
// Where visitors looked and clicked: left, top, size (em), strength
const HEAT = [[15, 32, 9, 0.75], [30, 38, 11, 0.9], [45, 43, 8, 0.65], [22, 47, 9, 0.7], [36, 56, 7, 0.45], [80, 27, 9, 0.6], [90, 10, 6, 0.8], [40, 84, 7, 0.5], [62, 84, 6, 0.4], [86, 84, 10, 1], [84, 86, 6, 0.9]];

const fade = { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.45 } };

/** The selection frame of a page editor, named after the data that decides this part. */
function Pick({ on, label, className }: { on: boolean; label: string; className?: string }) {
    if (!on) return null;
    return (
        <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.15 }} className={cn("absolute -inset-[0.5em] z-20 border-[0.14em] border-[#0d6efd] pointer-events-none", className)}>
            <span className="absolute left-[-0.14em] bottom-full bg-[#0d6efd] text-white text-[0.95em] font-medium leading-none px-[0.55em] py-[0.35em]">{label}</span>
            {["-left-[0.3em] -top-[0.3em]", "-right-[0.3em] -top-[0.3em]", "-left-[0.3em] -bottom-[0.3em]", "-right-[0.3em] -bottom-[0.3em]"].map((c) => <i key={c} className={cn("absolute w-[0.5em] h-[0.5em] bg-white border-[0.1em] border-[#0d6efd]", c)} />)}
        </motion.span>
    );
}

export function LandingPageVisual() {
    const { ref, stage: tick, running } = useStages(TOTAL, TICK, STARTS[1] + 1);
    const stage = STARTS.findLastIndex((n) => tick >= n);
    const beat = tick - STARTS[stage];
    // The asset: 1 the form is filled in, 2 Download is pressed, 3 the code is asked for, 6 the code is right and the asset downloads
    const form = stage === 2 ? beat : 0;
    // How many parts already carry the prospect's own version: company, industry, role, intent
    const step = stage === 0 ? tick : 4;
    const pick = (n: number) => stage === 0 && tick === n;

    return (
        <MotionConfig reducedMotion="user">
            <div ref={ref} aria-hidden className="w-full [container-type:inline-size]">
                <div className="text-[2.222cqw]">
                    {/* Browser window */}
                    <div style={{ fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif' }} className="relative h-[38em] flex flex-col rounded-[0.9em] overflow-hidden bg-white text-[#1b2430] ring-1 ring-black/15 shadow-[0_2.5em_5em_-1.5em_rgba(0,0,0,0.6)]">
                        <div className="relative h-[2.9em] shrink-0 bg-[#f1f1f3] border-b border-black/10 flex items-center gap-[0.55em] px-[1.1em]">
                            {["#ff5f57", "#febc2e", "#28c840"].map((c) => <i key={c} className="w-[0.85em] h-[0.85em] rounded-full" style={{ backgroundColor: c }} />)}
                            <span className="absolute left-1/2 -translate-x-1/2 w-[20em] h-[1.8em] rounded-[0.45em] bg-white border border-black/10 flex items-center justify-center gap-[0.4em] text-[#4b5563]"><Lock className="w-[0.8em] h-[0.8em]" strokeWidth={2.5} />{step >= 1 && <motion.span {...fade} className="text-[0.95em]">acmesolutions.com</motion.span>}</span>
                        </div>

                        <div className="relative flex-1 min-h-0 overflow-hidden">
                            <motion.div className="relative" animate={{ y: stage === 2 ? ASSET : stage === 1 && beat > 0 ? PROOF : "0em" }} transition={{ duration: 1.8, ease: [0.45, 0, 0.2, 1] }}>
                                {/* Menu */}
                                <div className="h-[3.8em] flex items-center justify-between px-[1.6em] bg-white">
                                    <span className="relative">
                                        <Pick on={pick(1)} label="Company" className="[&>span]:top-full [&>span]:bottom-auto" />
                                        {step >= 1
                                            ? <motion.span key="own" {...fade} className="flex items-center gap-[0.4em] text-[1.35em] tracking-tight"><b className="text-[1.35em] leading-none font-black italic text-[#c4261d]">A</b><span><b>Acme</b> Solutions</span></motion.span>
                                            : <span className="text-[1.35em] font-bold tracking-tight text-[#334155]">Company Inc.</span>}
                                    </span>
                                    <span className="flex items-center gap-[1.5em] text-[0.95em] text-[#374151]">
                                        {(step >= 3 ? ["Case for IT Leaders", "Contact"] : ["Home", "Solutions", "About"]).map((n) => <span key={n}>{n}</span>)}
                                        <span className={cn("px-[1em] py-[0.6em] rounded-[0.25em] font-medium text-white transition-colors duration-500", step >= 4 ? "bg-[#c4261d]" : "bg-[#475569]")}>{step >= 4 ? "Get Your Demo" : "Get Started"}</span>
                                    </span>
                                </div>

                                {/* Hero */}
                                <div className="relative h-[20em] bg-[#cbd5e1]">
                                    <Image src={photo("generic")} alt="" fill sizes="32rem" className="object-cover grayscale-[0.4]" />
                                    <motion.div initial={false} animate={{ opacity: step >= 2 ? 1 : 0 }} transition={{ duration: 0.7 }} className="absolute inset-0"><Image src={photo("hero")} alt="" fill sizes="32rem" className="object-cover object-[100%_12%]" /></motion.div>
                                    <div className="absolute inset-0 bg-gradient-to-r from-white via-white/85 via-40% to-transparent to-75%" />
                                    <Pick on={pick(2)} label="Industry" className="inset-y-[1.2em] left-[56%] right-[1em] [&>span]:bottom-auto [&>span]:top-0" />
                                    <div className="absolute left-[1.6em] top-1/2 -translate-y-1/2 w-[24em]">
                                        <Pick on={pick(3)} label="Role" />
                                        {step >= 3 ? (
                                            <motion.div key="own" {...fade}>
                                                <span className="block text-[1.35em] mb-[0.35em]">Hi John,</span>
                                                <span className="block text-[2.25em] font-bold leading-[1.12] tracking-[-0.025em]">Unlock New Efficiency for <span className="text-[#c4261d]">Acme Solutions</span> with Seamless Cloud Integration</span>
                                                <span className="block mt-[0.9em] text-[1.05em] leading-[1.45] text-[#4b5563] max-w-[21em]">See how we can transform Acme Solutions&rsquo; tech landscape with tailored cloud integration solutions.</span>
                                            </motion.div>
                                        ) : <span className="block text-[2.25em] font-bold leading-[1.12] tracking-[-0.025em] text-[#334155]">Boost Your Business Efficiency With Our Solution</span>}
                                    </div>
                                </div>

                                {/* Form */}
                                <div className="relative bg-[#16233a] text-white px-[1.6em] py-[1.4em]">
                                    <span className="block text-[1.25em] font-bold mb-[0.8em]">{step >= 4 ? "Speak With a Tech Integration Specialist!" : "Learn More!"}</span>
                                    <span className="grid grid-cols-[1fr_1fr_auto] gap-[0.8em]">
                                        {(step >= 4 ? ["John Smith", "acmesolutions.com"] : ["Name", "Email"]).map((v) => <span key={v} className={cn("h-[2.9em] rounded-[0.25em] bg-white flex items-center px-[0.9em]", step >= 4 ? "text-[#1b2430]" : "text-[#94a3b8]")}>{v}</span>)}
                                        <span className="relative">
                                            <Pick on={pick(4)} label="Intent" className="-inset-[0.35em]" />
                                            <span className={cn("h-[2.9em] px-[1.5em] rounded-[0.25em] flex items-center font-bold transition-colors duration-500", step >= 4 ? "bg-[#c4261d]" : "bg-[#64748b]")}>{step >= 4 ? "Book Your Demo" : "Get Started"}</span>
                                        </span>
                                    </span>
                                </div>

                                {/* Proof points */}
                                <div className="px-[1.6em] py-[1.8em] bg-white">
                                    <span className="block text-[1.5em] font-bold leading-tight tracking-[-0.02em] mb-[0.9em]">{step >= 3 ? "Why This Matters for IT Leaders Like John at Acme Solutions" : "Key Benefits for Your Business"}</span>
                                    <span className="grid grid-cols-3 gap-[1.2em]">
                                        {(step >= 4 ? benefits.own : benefits.generic).map(([title, text, img]) => (
                                            <span key={title} className="block">
                                                <span className="relative block aspect-[3/2] mb-[0.8em] bg-[#e5e7eb] overflow-hidden">{img && <Image src={photo(img)} alt="" fill sizes="11rem" className="object-cover" />}</span>
                                                <span className="block text-[1.1em] font-bold leading-[1.2]">{title}</span>
                                                <span className="block mt-[0.4em] text-[0.95em] leading-[1.4] text-[#4b5563]">{text}</span>
                                            </span>
                                        ))}
                                    </span>
                                </div>

                                {/* The asset and its form. The code is only asked for once the visitor presses Download. */}
                                <div className="absolute inset-x-0 top-[57em] h-[35.1em] bg-[#eef2f7] grid grid-cols-[16em_1fr] gap-[2em] items-center px-[1.8em]">
                                    <span className="block">
                                        <span className="relative block h-[21.5em] bg-white shadow-[0_1.4em_2.6em_-1em_rgba(15,23,42,0.5)] border-l-[0.35em] border-[#c4261d]">
                                            <span className="relative block h-[11.5em]"><Image src={photo("cloud")} alt="" fill sizes="14rem" className="object-cover" /></span>
                                            <span className="block p-[1.2em]">
                                                <span className="block text-[0.9em] text-[#c4261d] font-bold">White paper</span>
                                                <span className="block mt-[0.4em] text-[1.55em] font-bold leading-[1.15] tracking-[-0.02em]">Seamless Cloud Integration</span>
                                            </span>
                                        </span>
                                        <motion.span initial={false} animate={{ opacity: form >= 6 ? 1 : 0, y: form >= 6 ? 0 : 6 }} className="mt-[1em] flex items-center gap-[0.7em] bg-white rounded-[0.3em] p-[0.7em] shadow-sm">
                                            <FileText className="w-[1.7em] h-[1.7em] text-[#c4261d]" strokeWidth={1.6} />
                                            <span className="flex-1 h-[0.4em] rounded-full bg-[#e5e7eb] overflow-hidden"><motion.i initial={false} animate={{ scaleX: form >= 6 ? 1 : 0 }} transition={{ duration: form >= 6 ? 1.1 : 0, delay: form >= 6 ? 0.3 : 0 }} className="block h-full origin-left bg-[#15803d]" /></span>
                                            <motion.i initial={false} animate={{ opacity: form >= 7 ? 1 : 0.15 }}><Check className="w-[1.4em] h-[1.4em] text-[#15803d]" strokeWidth={3} /></motion.i>
                                        </motion.span>
                                    </span>
                                    <span className="block self-start mt-[2.2em] bg-white rounded-[0.4em] p-[1.5em] shadow-[0_1.4em_2.6em_-1.2em_rgba(15,23,42,0.4)]">
                                        {fields.map(([label, value], i) => (
                                            <span key={label} className="block mb-[0.9em]">
                                                <span className="block text-[0.95em] font-medium mb-[0.35em]">{label} <span className="text-[#c4261d]">*</span></span>
                                                <span className="h-[2.8em] rounded-[0.25em] border border-[#9ca3af] flex items-center px-[0.8em] overflow-hidden whitespace-nowrap">
                                                    {form >= 1 && <motion.span initial={{ clipPath: "inset(0 100% 0 0)" }} animate={{ clipPath: "inset(0 0% 0 0)" }} transition={{ delay: i * 0.45, duration: 0.4, ease: "linear" }}>{value}</motion.span>}
                                                </span>
                                            </span>
                                        ))}
                                        {form < 3 ? (
                                            <motion.span animate={{ scale: form === 2 ? [1, 1, 0.96, 1] : 1 }} transition={{ duration: 0.9 }} className="mt-[1.3em] h-[3.1em] rounded-[0.25em] bg-[#c4261d] text-white font-bold flex items-center justify-center"><span className="text-[1.1em]">Download</span></motion.span>
                                        ) : (
                                            <motion.span {...fade} className="block mt-[1.3em]">
                                                <span className="block text-[1.05em] font-bold">5-digit OTP verification</span>
                                                <span className="mt-[0.6em] flex gap-[0.6em]">
                                                    {code.map((n, i) => (
                                                        <span key={i} className={cn("flex-1 h-[3.2em] rounded-[0.25em] border flex items-center justify-center transition-colors", form >= 6 ? "border-[#15803d]" : "border-[#9ca3af]")}>
                                                            <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 + i * 0.3, duration: 0.05 }} className="text-[1.5em]">{n}</motion.span>
                                                        </span>
                                                    ))}
                                                </span>
                                                <span className={cn("mt-[0.9em] h-[3em] rounded-[0.25em] text-white font-bold flex items-center justify-center transition-colors duration-300", form >= 6 ? "bg-[#15803d]" : "bg-[#94a3b8]")}><span className="text-[1.05em]">Secure content access</span></span>
                                            </motion.span>
                                        )}
                                    </span>
                                </div>
                            </motion.div>

                            {/* Heatmap of the visitor's activity, and the score it adds up to */}
                            <AnimatePresence>
                                {stage === 3 && (
                                    <motion.div key="heat" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-20">
                                        <div className="absolute inset-0 bg-[#1e3a8a]/25" />
                                        <div className="absolute inset-0 blur-[0.35em]">
                                            {HEAT.map(([x, y, size, power], i) => (
                                                <motion.i
                                                    key={i}
                                                    initial={{ opacity: 0, scale: 0.4 }}
                                                    animate={{ opacity: power, scale: 1 }}
                                                    transition={{ delay: 0.3 + i * 0.16, duration: 0.7 }}
                                                    className="absolute rounded-full"
                                                    style={{ left: `${x}%`, top: `${y}%`, width: `${size}em`, height: `${size * 0.8}em`, marginLeft: `${-size / 2}em`, marginTop: `${-size * 0.4}em`, background: "radial-gradient(closest-side, rgba(239,40,20,.85), rgba(255,170,0,.7) 35%, rgba(120,220,60,.45) 62%, rgba(40,140,255,.2) 82%, transparent)" }}
                                                />
                                            ))}
                                        </div>
                                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.8 }} className="absolute right-[1.2em] top-[18em] w-[14em] rounded-[0.4em] bg-white p-[1em] shadow-[0_1em_2.5em_-0.6em_rgba(0,0,0,0.5)]">
                                            <span className="block font-bold">Engagement scoring</span>
                                            <span className="mt-[0.7em] block h-[0.6em] rounded-full bg-[#e5e7eb] overflow-hidden"><motion.i initial={{ scaleX: 0 }} animate={{ scaleX: 0.86 }} transition={{ delay: 2.1, duration: 1.4, ease: "easeOut" }} className="block h-full origin-left bg-[#c4261d]" /></span>
                                        </motion.div>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {/* Pointer: the page editor first, the visitor's click last */}
                            {running && stage !== 1 && (
                                <motion.span
                                    initial={false}
                                    animate={stage === 0 ? { left: POINTER[tick][0], top: POINTER[tick][1] } : stage === 2 ? { left: FORM_POINTER[beat][0], top: FORM_POINTER[beat][1] } : { left: "85%", top: "87%" }}
                                    transition={{ duration: 0.55, ease: "easeInOut" }}
                                    className="absolute z-40"
                                ><MousePointer2 className="w-[1.9em] h-[1.9em] fill-black text-white drop-shadow" strokeWidth={1.6} /></motion.span>
                            )}
                        </div>
                    </div>

                    {/* Which stage this is */}
                    <div className="pt-[1.8em]">
                        <div className="grid grid-cols-4 gap-[0.6em]">
                            {captions.map((c, i) => (
                                <span key={c} className="h-[2px] bg-ink/15 overflow-hidden">
                                    {i < stage && <i className="block h-full bg-ink/70" />}
                                    {i === stage && <motion.i key={String(running)} initial={{ scaleX: running ? 0 : 1 }} animate={{ scaleX: 1 }} transition={{ duration: (LENGTHS[i] * TICK) / 1000, ease: "linear" }} className="block h-full origin-left bg-ink/70" />}
                                </span>
                            ))}
                        </div>
                        <motion.p key={stage} data-lp-caption={stage} {...fade} className="mt-3 h-[2.8em] text-sm md:text-base leading-[1.4] text-ink/75">{captions[stage]}</motion.p>
                    </div>
                </div>
            </div>
        </MotionConfig>
    );
}
