import {
    AudioLines, BarChart3, Check, Clock, FileText, Languages, Mail, Mic, MousePointer2, Search, Send, ShieldCheck, User, Users, type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Moving picture panels, carried over from the original site.
 * They are decoration: every label is a word already used in the text beside the panel, and no figures are shown.
 * All movement is CSS (see "Moving panels" in globals.css) and stops for visitors who ask for reduced motion.
 */
const s = (delay: number, extra?: React.CSSProperties): React.CSSProperties => ({ animationDelay: `${delay}s`, ...extra });

function Panel({ children, className }: { children: React.ReactNode; className?: string }) {
    return (
        <div aria-hidden className={cn("vis relative w-full h-full rounded-3xl overflow-hidden flex items-center justify-center p-6", className)}>
            <div className="absolute inset-0 vis-dots" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 aspect-square vis-glow" />
            {children}
        </div>
    );
}

function Pill({ children, className, style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
    return <span style={style} className={cn("vis-chip px-3.5 py-1.5 rounded-full border text-xs md:text-sm font-bold whitespace-nowrap", className)}>{children}</span>;
}

/** Turning wire globe with floating tags. */
export function GlobePanel({ labels }: { labels: string[] }) {
    const spots = ["left-[7%] top-[22%]", "right-[6%] top-[40%]", "left-[12%] bottom-[16%]"];
    const edge = ["border-[#33b5ff]", "border-[#efef39]", "border-[#0158e6]"];
    return (
        <Panel>
            <svg viewBox="0 0 200 200" className="relative h-full max-w-full text-ink/35" fill="none" stroke="currentColor" strokeWidth="1.2">
                <circle cx="100" cy="100" r="88" className="text-brand-cyan" stroke="currentColor" />
                <path d="M12 100H188M25 54H175M25 146H175" />
                {[0, 1, 2, 3].map((i) => <ellipse key={i} cx="100" cy="100" rx="88" ry="88" vectorEffect="non-scaling-stroke" className="a-meridian" style={s(-i * 3)} />)}
                <path d="M52 70Q100 14 152 92" className="text-brand-cyan a-dash" stroke="currentColor" strokeWidth="2" strokeDasharray="5 6" />
                <path d="M152 92Q120 168 62 138" className="text-brand-yellow a-dash" stroke="currentColor" strokeWidth="2" strokeDasharray="5 6" />
                {[[52, 70], [152, 92], [62, 138]].map(([x, y], i) => (
                    <g key={i} stroke="none">
                        <circle cx={x} cy={y} r="8" className="fill-[#33b5ff] a-ping" style={s(i * 0.7)} />
                        <circle cx={x} cy={y} r="4" className="fill-[#33b5ff]" />
                    </g>
                ))}
            </svg>
            {labels.map((l, i) => <Pill key={l} className={cn("absolute a-float", spots[i], edge[i])} style={s(i * 0.8)}>{l}</Pill>)}
        </Panel>
    );
}

/** Rows that get ticked off one after another. */
export function ChecklistPanel({ labels, icon: Icon = ShieldCheck }: { labels: string[]; icon?: LucideIcon }) {
    return (
        <Panel>
            <div className="relative w-[82%] max-w-sm space-y-2 md:space-y-3">
                {labels.map((l, i) => (
                    <div key={l} className="vis-chip a-row flex items-center gap-3 border px-3 py-2 md:p-3.5 rounded-xl" style={s(i * 1.1)}>
                        <span className="a-tick w-7 h-7 rounded-full bg-green-500/20 border border-green-500/40 flex items-center justify-center shrink-0" style={s(i * 1.1)}>
                            <Check className="w-3.5 h-3.5 text-green-500" strokeWidth={3} />
                        </span>
                        <span className="text-sm md:text-base font-medium">{l}</span>
                    </div>
                ))}
            </div>
            <span className="absolute right-0 bottom-0 bg-[#0158e6] p-4 md:p-5 rounded-tl-3xl text-white">
                <Icon className="w-7 h-7 md:w-8 md:h-8 a-nudge" />
            </span>
        </Panel>
    );
}

/** Three settings that light up one after another. */
export function AdaptPanel({ labels }: { labels: [string, string, string] }) {
    const icons = [Languages, AudioLines, Clock];
    return (
        <Panel>
            <div className="absolute h-[92%] aspect-square rounded-full border border-dashed border-ink/20 a-spin" />
            <div className="relative w-[86%] max-w-md space-y-3 md:space-y-4">
                {labels.map((l, i) => {
                    const Icon = icons[i];
                    return (
                        <div key={l} className="vis-chip a-row flex items-center gap-4 border p-3 md:p-4 rounded-2xl" style={s(i * 1.45)}>
                            <span className="w-11 h-11 md:w-14 md:h-14 rounded-xl bg-[#0158e6] text-white flex items-center justify-center shrink-0 a-beat" style={s(i * 1.45)}><Icon className="w-5 h-5 md:w-7 md:h-7" strokeWidth={1.7} /></span>
                            <span className="flex-1 min-w-0">
                                <span className="block text-base md:text-lg font-bold">{l}</span>
                                <span className="mt-2 block h-1.5 rounded-full bg-ink/10 overflow-hidden"><i className={cn("block h-full rounded-full a-fill", i === 1 ? "bg-[#efef39]" : "bg-[#33b5ff]")} style={s(i * 1.1)} /></span>
                            </span>
                        </div>
                    );
                })}
            </div>
        </Panel>
    );
}

/** A small group of people inside turning target rings. */
export function PeoplePanel() {
    return (
        <Panel>
            <div className="absolute h-[88%] aspect-square rounded-full border border-dashed border-ink/20 a-spin" />
            <div className="absolute h-[60%] aspect-square rounded-full border border-dashed border-[#33b5ff]/50 a-spin-back" />
            <div className="absolute h-[60%] aspect-square rounded-full border border-[#33b5ff] a-ring" />
            <div className="relative flex gap-3 md:gap-4">
                {[0, 1, 2].map((i) => (
                    <div key={i} style={s(i * 0.35)} className={cn("a-float vis-chip w-20 h-28 md:w-24 md:h-32 rounded-2xl border flex flex-col items-center justify-center gap-3", i === 1 && "border-[#33b5ff] shadow-[0_0_30px_rgba(51,181,255,0.35)]")}>
                        <User className={cn("w-8 h-8 md:w-9 md:h-9", i === 1 ? "text-brand-cyan" : "text-ink/40")} />
                        <span className={cn("h-1.5 w-10 rounded-full", i === 1 ? "bg-[#33b5ff]" : "bg-ink/15")} />
                    </div>
                ))}
            </div>
        </Panel>
    );
}

/** Round stages with a dot travelling between them. */
export function FlowPanel({ labels }: { labels: string[] }) {
    return (
        <Panel className="px-3 md:px-6">
            <div className="relative w-full flex items-center">
                {labels.map((l, i) => (
                    <div key={l} className={cn("flex items-center", i > 0 && "flex-1 min-w-0")}>
                        {i > 0 && (
                            <span className="relative h-px flex-1 min-w-3 bg-ink/25">
                                <span className="absolute inset-0 a-travel" style={s(i * 0.8)}><i className="absolute -top-1 -left-1 w-2 h-2 rounded-full bg-[#efef39] shadow-[0_0_10px_#efef39]" /></span>
                            </span>
                        )}
                        <span className="relative w-[5.6rem] h-[5.6rem] md:w-28 md:h-28 shrink-0">
                            <span className="absolute inset-0 rounded-full border border-[#33b5ff] a-ring" style={s(i * 0.8)} />
                            <span className="vis-chip absolute inset-0 rounded-full border flex flex-col items-center justify-center gap-2 p-2 text-center">
                                <i className="w-2.5 h-2.5 rounded-full bg-[#33b5ff] a-blink" style={s(i * 0.8)} />
                                <span className="text-[11px] md:text-xs font-bold leading-tight">{l}</span>
                            </span>
                        </span>
                    </div>
                ))}
            </div>
        </Panel>
    );
}

/** Fanned documents that keep sliding apart and together. */
export function DocumentsPanel({ labels }: { labels: string[] }) {
    const icons = [FileText, BarChart3, Users];
    const colours = ["text-brand-cyan", "text-brand-yellow", "text-pink-400"];
    return (
        <Panel>
            <div className="relative h-[62%] aspect-[3/4]">
                {[2, 1, 0].map((i) => {
                    const Icon = icons[i];
                    return (
                        <div key={i} style={{ "--x": `${(i - 1) * 88}%`, "--r": `${(i - 1) * 9}deg` } as React.CSSProperties} className="a-fan vis-chip absolute inset-0 rounded-2xl border shadow-2xl flex flex-col items-center justify-center gap-2.5 p-3">
                            <Icon className={cn("w-8 h-8 md:w-10 md:h-10", colours[i])} strokeWidth={1.6} />
                            <span className="text-[11px] md:text-sm font-bold text-center leading-tight">{labels[i]}</span>
                            <span className="w-full h-1.5 rounded-full bg-ink/10 overflow-hidden"><i className="block h-full bg-[#33b5ff] rounded-full a-fill" style={s(i * 0.6)} /></span>
                            <span className="w-3/4 h-1.5 rounded-full bg-ink/10" />
                            <span className="w-2/3 h-1.5 rounded-full bg-ink/10" />
                        </div>
                    );
                })}
            </div>
        </Panel>
    );
}

const BARS = [38, 62, 48, 80, 55, 92, 70, 44, 76, 58, 96, 66, 50, 84, 60, 72, 46, 88, 64, 52];

/** Moving bars. A picture of a report, not data. */
export function BarsPanel({ label }: { label: string }) {
    return (
        <Panel className="flex-col items-stretch justify-between p-6 md:p-8">
            <div className="relative flex justify-between items-center mb-6">
                <span className="text-sm md:text-base font-bold">{label}</span>
                <i className="w-2.5 h-2.5 rounded-full bg-[#efef39] a-blink" />
            </div>
            <div className="relative flex-1 flex items-end gap-1 md:gap-1.5 border-b border-ink/15">
                {BARS.map((h, i) => <span key={i} style={s(-i * 0.23, { height: `${h}%` })} className="a-bar flex-1 rounded-t-sm bg-gradient-to-t from-[#0158e6] to-[#33b5ff]" />)}
            </div>
            <div className="relative mt-5 flex gap-3">
                <span className="h-1.5 flex-1 rounded-full bg-ink/10 overflow-hidden"><i className="block h-full bg-[#33b5ff] rounded-full a-fill" /></span>
                <span className="h-1.5 w-1/4 rounded-full bg-ink/10" />
            </div>
        </Panel>
    );
}

/** An email and a voice call, both live. */
export function ConversationPanel({ labels }: { labels: [string, string] }) {
    return (
        <Panel>
            <div className="relative w-[88%] max-w-sm space-y-4">
                <div className="vis-chip a-float rounded-2xl rounded-bl-sm border p-4 md:p-5 mr-8">
                    <div className="flex items-center gap-3 mb-3">
                        <span className="w-9 h-9 rounded-full bg-[#0158e6]/25 flex items-center justify-center"><Mail className="w-4 h-4 text-brand-cyan" /></span>
                        <span className="text-sm font-bold">{labels[0]}</span>
                    </div>
                    <span className="block h-1.5 rounded-full bg-ink/10 overflow-hidden mb-2"><i className="block h-full bg-[#33b5ff] rounded-full a-fill" /></span>
                    <span className="block h-1.5 w-2/3 rounded-full bg-ink/10" />
                </div>
                <div className="a-float ml-8 rounded-2xl rounded-br-sm bg-[#0158e6] text-white p-4 md:p-5 flex items-center gap-3" style={s(1.2)}>
                    <span className="relative w-9 h-9 shrink-0 rounded-full bg-white/20 flex items-center justify-center">
                        <i className="absolute inset-0 rounded-full border border-white a-ring" /><Mic className="w-4 h-4" />
                    </span>
                    <span className="text-sm font-bold">{labels[1]}</span>
                    <span className="flex-1 h-8 flex items-center justify-end gap-1">
                        {[40, 80, 55, 100, 65, 90, 45, 75, 35].map((h, i) => <i key={i} style={s(-i * 0.31, { height: `${h}%` })} className="a-wave w-1 rounded-full bg-white/90" />)}
                    </span>
                </div>
            </div>
        </Panel>
    );
}

/** A centre point with lines running out to named parts. */
export function HubPanel({ labels, icon: Icon = Send }: { labels: string[]; icon?: LucideIcon }) {
    const all = [[22, 20], [78, 20], [78, 80], [22, 80]];
    const pts = labels.length === 3 ? [[50, 14], [82, 78], [18, 78]] : all;
    return (
        <Panel>
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full" fill="none">
                {pts.map(([x, y], i) => (
                    <path key={i} d={`M50 50L${x} ${y}`} vectorEffect="non-scaling-stroke" stroke={i % 2 ? "#33b5ff" : "var(--brand-yellow-vivid)"} strokeWidth="2" strokeDasharray="5 7" className="a-dash" />
                ))}
            </svg>
            <span className="absolute w-40 h-40 rounded-full border border-[#33b5ff] a-ring" />
            <span className="relative w-24 h-24 md:w-28 md:h-28 rounded-3xl bg-[#0158e6] text-white flex items-center justify-center shadow-[0_0_50px_rgba(1,88,230,0.6)]"><Icon className="w-10 h-10 md:w-12 md:h-12 a-nudge" strokeWidth={1.6} /></span>
            {pts.map(([x, y], i) => (
                <span key={i} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${x}%`, top: `${y}%` }}>
                    <Pill className="block a-float border-ink/25" style={s(i * 0.6)}>{labels[i]}</Pill>
                </span>
            ))}
        </Panel>
    );
}

/** A contact card passed on with its notes. */
export function HandoffPanel() {
    return (
        <Panel>
            <div className="a-float vis-chip relative w-60 md:w-72 rounded-3xl border shadow-2xl p-6 md:p-7">
                <div className="flex items-center gap-4 mb-6">
                    <span className="w-12 h-12 rounded-full bg-[#33b5ff]/20 flex items-center justify-center"><User className="w-6 h-6 text-brand-cyan" /></span>
                    <span className="flex-1 space-y-2"><i className="block h-2 rounded-full bg-ink/25" /><i className="block h-1.5 w-2/3 rounded-full bg-ink/15" /></span>
                </div>
                <div className="space-y-3">
                    {[0, 1, 2].map((i) => (
                        <span key={i} className="flex items-center gap-3">
                            <Check className="w-4 h-4 text-green-500 a-tick" strokeWidth={3} style={s(i * 1.1)} />
                            <span className="h-1.5 flex-1 rounded-full bg-ink/10 overflow-hidden"><i className="block h-full bg-[#33b5ff] rounded-full a-fill" style={s(i * 0.8)} /></span>
                        </span>
                    ))}
                </div>
                <span className="absolute -right-5 -bottom-5 w-14 h-14 rounded-2xl bg-[#efef39] text-black flex items-center justify-center shadow-[0_0_30px_rgba(239,239,57,0.4)]"><Send className="w-6 h-6 a-nudge" /></span>
            </div>
        </Panel>
    );
}

/** Bars inside a dial that keeps turning. */
export function ReviewPanel() {
    return (
        <Panel>
            <div className="absolute h-[86%] aspect-square rounded-full border border-ink/15 a-spin">
                {Array.from({ length: 12 }, (_, i) => <i key={i} className="absolute inset-0" style={{ rotate: `${i * 30}deg` }}><i className={cn("absolute left-1/2 top-0 w-0.5 h-4", i % 3 ? "bg-ink/25" : "bg-[#efef39]")} /></i>)}
            </div>
            <div className="vis-chip relative rounded-[2rem] border shadow-2xl p-7 md:p-9 flex flex-col items-center gap-5">
                <BarChart3 className="w-10 h-10 md:w-12 md:h-12 text-brand-cyan" strokeWidth={1.6} />
                <span className="flex items-end gap-1.5 h-14 md:h-16">
                    {[45, 75, 35, 100, 60].map((h, i) => <i key={i} style={s(-i * 0.4, { height: `${h}%` })} className="a-bar w-2.5 rounded-t-sm bg-[#33b5ff]" />)}
                </span>
            </div>
        </Panel>
    );
}

/** Radar sweep that picks out points. */
export function RadarPanel() {
    return (
        <Panel>
            <div className="relative h-[92%] aspect-square rounded-full border border-[#33b5ff]/50 overflow-hidden">
                <i className="absolute inset-[17%] rounded-full border border-[#33b5ff]/40" />
                <i className="absolute inset-[34%] rounded-full border border-[#33b5ff]/40" />
                <i className="absolute left-1/2 top-0 h-full w-px bg-[#33b5ff]/25" /><i className="absolute top-1/2 left-0 w-full h-px bg-[#33b5ff]/25" />
                <i className="absolute inset-0 vis-sweep a-sweep" />
                {[[66, 24, 0.5], [78, 60, 1.35], [34, 70, 2.55], [27, 36, 3.3]].map(([x, y, d], i) => (
                    <i key={i} className="a-blip absolute w-3.5 h-3.5 rounded-full bg-[#efef39] shadow-[0_0_14px_#efef39]" style={s(d, { left: `${x}%`, top: `${y}%` })} />
                ))}
            </div>
        </Panel>
    );
}

/** A search lens with rings closing in on it. */
export function SearchPanel() {
    return (
        <Panel>
            {[0, 1.2, 2.4].map((d) => <i key={d} className="absolute w-44 h-44 rounded-full border border-[#0158e6] a-ring" style={s(d)} />)}
            {Array.from({ length: 8 }, (_, i) => (
                <i key={i} className="absolute inset-0 flex justify-center" style={{ rotate: `${i * 45}deg` }}><i className="a-drop w-0.5 h-10 bg-gradient-to-b from-transparent to-[#33b5ff]" style={s(i * 0.25)} /></i>
            ))}
            <div className="vis-chip relative rounded-3xl border shadow-2xl p-7 md:p-8">
                <Search className="w-12 h-12 md:w-14 md:h-14 text-brand-cyan a-look" strokeWidth={1.6} />
                <span className="block mt-5 h-1.5 w-20 rounded-full bg-ink/10 overflow-hidden"><i className="block h-full rounded-full bg-[#33b5ff] a-fill" /></span>
            </div>
        </Panel>
    );
}

/** An email click that lands on a page. */
export function ClickPanel() {
    return (
        <Panel>
            <div className="relative w-full max-w-md flex items-center">
                <div className="vis-chip relative w-[40%] rounded-2xl border shadow-2xl p-4">
                    <Mail className="w-6 h-6 text-brand-cyan mb-3" />
                    <i className="block h-1.5 rounded-full bg-ink/15 mb-2" /><i className="block h-1.5 w-2/3 rounded-full bg-ink/15 mb-4" />
                    <i className="block h-7 rounded-lg bg-[#0158e6] a-press" />
                    <MousePointer2 className="absolute right-3 -bottom-2 w-6 h-6 fill-[#efef39] text-black a-cursor" />
                </div>
                <span className="relative h-px flex-1 bg-ink/25"><span className="absolute inset-0 a-travel"><i className="absolute -top-1 -left-1 w-2 h-2 rounded-full bg-[#efef39] shadow-[0_0_10px_#efef39]" /></span></span>
                <div className="vis-chip w-[46%] rounded-2xl border shadow-2xl overflow-hidden">
                    <div className="h-6 bg-ink/10 flex items-center gap-1.5 px-3"><i className="w-2 h-2 rounded-full bg-red-500/70" /><i className="w-2 h-2 rounded-full bg-yellow-500/70" /><i className="w-2 h-2 rounded-full bg-green-500/70" /></div>
                    <div className="p-4 space-y-3">
                        <i className="block h-2.5 w-3/4 rounded bg-ink/25 a-blink" />
                        <i className="block h-16 md:h-20 rounded-lg bg-[#0158e6]/20 border border-[#0158e6]/40" />
                        <span className="block h-1.5 rounded-full bg-ink/10 overflow-hidden"><i className="block h-full rounded-full bg-[#33b5ff] a-fill" /></span>
                    </div>
                </div>
            </div>
        </Panel>
    );
}

const MOVES = { float: "a-float", ring: "a-nudge", spin: "a-spin", beat: "a-beat", look: "a-look" };
export type Move = keyof typeof MOVES;

/** Icon tile in the original site's style, with a small continuous movement. */
export function LiveIcon({ icon: Icon, tone = "cyan", move = "beat", delay = 0, className }: { icon: LucideIcon; tone?: "cyan" | "yellow"; move?: Move; delay?: number; className?: string }) {
    return (
        <span aria-hidden className={cn("relative inline-flex w-fit p-4 rounded-2xl border border-ink/10 bg-ink/5 shrink-0 transition-transform duration-500 group-hover:scale-110", tone === "yellow" ? "text-brand-yellow" : "text-brand-cyan", className)}>
            <span className="absolute inset-0 rounded-2xl border border-current a-halo" style={s(delay)} />
            <Icon className={cn("w-8 h-8", MOVES[move])} strokeWidth={1.5} style={s(delay)} />
        </span>
    );
}
