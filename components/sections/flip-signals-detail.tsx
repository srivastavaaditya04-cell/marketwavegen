import { ArrowRight, Building2, Clock, Cpu, MapPin, MessageCircle, Search, Star, Tags, TrendingUp, Truck, User, Zap } from "lucide-react";
import { Band } from "@/components/site/kit";
import { Reveal } from "@/components/site/motion";
import { cn } from "@/lib/utils";

// Text copied word for word from the three Flip Signals pictures in "2412 suggestion.docx".
const steps = [
    { icon: Search, title: "Capture", text: "Buyer expressions from forums, reviews, jobs, and social posts" },
    { icon: Cpu, title: "Decode", text: "AI + human QA interpret context and tone" },
    { icon: Tags, title: "Tag", text: "Pricing, churn, adoption, renewal, support" },
    { icon: TrendingUp, title: "Score", text: "Urgency (0–100) using recency × severity × tone" },
    { icon: Truck, title: "Deliver", text: "Buyer quotes, urgency, contacts into your CRM" },
];

type Tone = "blue" | "red" | "plain";
const drivers: [string, string, Tone][] = [["Quality", "High (85%)", "blue"], ["Cost Sensitivity", "Medium (60%)", "plain"], ["Responsiveness", "High (90%)", "blue"]];
const urgency: [string, string, Tone][] = [["Commercial Severity", "Critical", "red"], ["Emotional Intensity", "High Frustration", "red"], ["Timeline", "Q1 Decision", "blue"]];

const platforms = ["Flip Signals", "Bombora", "ZoomInfo", "6sense", "Demandbase"];
const comparison = [
    ["Signal Source", "Buyer expressions: reviews, forums, jobs, posts", "Topic surges", "Web activity", "Black-box AI", "Engagement data"],
    ["Context Tags", "Yes: pricing, churn, adoption, support", "No", "Limited", "No", "Minimal"],
    ["Emotion Layer", "Yes: frustration, regret, urgency, excitement", "No", "No", "No", "No"],
    ["Urgency Scoring", "0–100: recency × severity × tone", "Volume only", "Frequency-based", "Hidden", "Engagement only"],
    ["Transparency", "Verbatim quotes + sources", "None", "Partial", "None", "None"],
    ["Compliance", "100% public, GDPR-safe, auditable", "Publisher dependent", "Mixed", "ID graph", "Cookie/IP heavy"],
    ["Best Fit Teams", "SMB → Enterprise, affordable and scalable", "Mid-size", "Enterprise", "Enterprise", "Enterprise"],
    ["Key Differentiator", "Emotion-led, verifiable, urgency-based signals", "Volume only", "Data breadth", "Prediction", "Engagement only"],
];
const valueColour = (v: string) =>
    ["No", "None", "Hidden"].includes(v) ? "text-red-600 [html:not([data-theme=light])_&]:text-red-400"
        : ["Limited", "Minimal", "Partial"].includes(v) ? "text-orange-700 [html:not([data-theme=light])_&]:text-orange-400"
            : "text-ink/70";

function Title({ children, text }: { children: React.ReactNode; text: string }) {
    return (
        <Reveal className="text-center max-w-3xl mx-auto mb-10 md:mb-14">
            <h3 className="text-3xl md:text-5xl font-bold text-ink leading-tight mb-4">{children}</h3>
            <p className="text-lg md:text-xl text-ink/65 leading-relaxed">{text}</p>
        </Reveal>
    );
}

function Statement({ children }: { children: React.ReactNode }) {
    return <Reveal><p className="glass rounded-3xl max-w-4xl mx-auto mt-10 md:mt-14 px-6 py-8 md:p-10 text-center text-xl md:text-2xl font-semibold text-ink leading-snug">{children}</p></Reveal>;
}

function Card({ icon: Icon, title, className, children }: { icon: typeof User; title: string; className?: string; children: React.ReactNode }) {
    return (
        <Reveal className={cn("h-full", className)}>
            <div className="glass h-full rounded-3xl p-6 md:p-8">
                <h4 className="flex items-center gap-3 text-xl md:text-2xl font-bold text-ink mb-6"><Icon className="w-6 h-6 shrink-0 text-brand-cyan a-beat" aria-hidden />{title}</h4>
                {children}
            </div>
        </Reveal>
    );
}

const pill = { blue: "bg-[#0158e6] text-white", red: "bg-[#c93636] text-white", plain: "bg-ink/10 text-ink" };

function Rows({ rows }: { rows: [string, string, Tone][] }) {
    return (
        <dl className="space-y-4">
            {rows.map(([k, v, tone]) => (
                <div key={k} className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                    <dt className="text-ink/80">{k}</dt>
                    <dd className={cn("rounded-full px-3.5 py-1 text-sm font-bold", pill[tone])}>{v}</dd>
                </div>
            ))}
        </dl>
    );
}

export function FlipSignalsDetail() {
    return (
        <>
            <Band glow="cyan" className="md:py-20">
                <Title text="From raw buyer expressions to actionable intelligence in 5 steps">How Flip Signals Works</Title>
                <ol className="grid gap-8 lg:grid-cols-5 lg:gap-7">
                    {steps.map((s, i) => (
                        <li key={s.title} className="relative">
                            <Reveal delay={i * 0.12} className="h-full">
                                <div className="glass a-row h-full rounded-3xl border p-6 text-center" style={{ animationDelay: `${i * 0.88}s` }}>
                                    <span className="mx-auto mb-4 w-16 h-16 rounded-full bg-[#33b5ff]/15 flex items-center justify-center"><s.icon className="w-7 h-7 text-brand-cyan" aria-hidden /></span>
                                    <span className="mx-auto mb-3 w-8 h-8 rounded-full bg-[#0158e6] text-white text-sm font-bold flex items-center justify-center" aria-hidden>{i + 1}</span>
                                    <h4 className="text-xl font-bold text-ink mb-3">{s.title}</h4>
                                    <p className="text-ink/70 leading-relaxed">{s.text}</p>
                                </div>
                            </Reveal>
                            {i < steps.length - 1 && <ArrowRight className="absolute text-brand-cyan w-5 h-5 left-1/2 -translate-x-1/2 -bottom-[26px] rotate-90 lg:rotate-0 lg:translate-x-0 lg:left-auto lg:-right-6 lg:bottom-auto lg:top-1/2" aria-hidden />}
                        </li>
                    ))}
                </ol>
                <Statement>Signals include what the buyer said, why they said it, and how urgent it is.</Statement>
            </Band>

            <Band glow="split" className="md:py-20">
                <Title text="See how Flip Signals transforms raw buyer expressions into actionable intelligence">Proof in Action</Title>
                <div className="grid gap-6 md:gap-8 lg:grid-cols-6">
                    <Card icon={User} title="Signal Profile" className="lg:col-span-3">
                        <ul className="space-y-4 text-ink/80">
                            <li className="flex gap-3 font-semibold text-ink"><Building2 className="w-5 h-5 mt-0.5 shrink-0 text-ink/50" aria-hidden />Senior Marketing Director</li>
                            <li className="flex gap-3"><Building2 className="w-5 h-5 mt-0.5 shrink-0 text-ink/50" aria-hidden />TechCorp Solutions (500+ employees)</li>
                            <li className="flex flex-wrap gap-2">{["SaaS", "B2B Technology"].map((t) => <span key={t} className="rounded-full px-3.5 py-1 text-sm font-bold bg-ink/10 text-ink">{t}</span>)}</li>
                            <li className="flex gap-3"><MapPin className="w-5 h-5 mt-0.5 shrink-0 text-ink/50" aria-hidden />San Francisco, CA</li>
                        </ul>
                    </Card>
                    <Card icon={MessageCircle} title="Outreach Hook" className="lg:col-span-3">
                        <div className="rounded-2xl bg-ink/5 p-5 md:p-6">
                            <p className="text-lg italic text-ink leading-relaxed mb-3">&quot;Our current analytics platform is giving us data overload but zero actionable insights. The reporting is beautiful but our conversion rates are still terrible.&quot;</p>
                            <p className="text-ink/65 leading-relaxed">Direct line to start conversation about actionable analytics and conversion optimization.</p>
                        </div>
                    </Card>
                    <Card icon={Star} title="Value Drivers" className="lg:col-span-2"><Rows rows={drivers} /></Card>
                    <Card icon={Clock} title="Urgency Breakdown" className="lg:col-span-2"><Rows rows={urgency} /></Card>
                    <Card icon={TrendingUp} title="Priority Score" className="lg:col-span-2">
                        <div className="text-center">
                            <p className="text-6xl font-bold text-brand-cyan mb-4">92</p>
                            <p className={cn("inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-bold", pill.blue)}><Zap className="w-4 h-4" aria-hidden />Immediate Outreach</p>
                            <p className="mt-4 text-ink/65">Account ready for immediate engagement</p>
                        </div>
                    </Card>
                </div>
                <Statement>This is the difference between raw intent and real buyer readiness.</Statement>
            </Band>

            <Band glow="wash" className="md:py-20">
                <Title text="See how Flip Signals stacks up against traditional intent platforms">Competitor Comparison</Title>
                <Reveal>
                    <div className="glass rounded-3xl overflow-x-auto" tabIndex={0} role="region" aria-label="Competitor Comparison">
                        <table className="w-full min-w-[58rem] text-center border-collapse">
                            <thead>
                                <tr>
                                    <th scope="col" className="p-5 font-bold text-ink">Feature</th>
                                    {platforms.map((p, i) => <th key={p} scope="col" className="p-5"><span className={cn("inline-block rounded-full px-4 py-1.5 font-bold whitespace-nowrap", i ? pill.plain : pill.blue)}>{p}</span></th>)}
                                </tr>
                            </thead>
                            <tbody>
                                {comparison.map(([feature, ours, ...others], r) => (
                                    <tr key={feature} className={cn("border-t border-ink/10", r === comparison.length - 1 && "bg-[#33b5ff]/10")}>
                                        <th scope="row" className={cn("p-5 text-ink", r === comparison.length - 1 ? "font-bold" : "font-medium")}>{feature}</th>
                                        <td className="p-5 font-semibold text-brand-cyan w-[24%]">{ours}</td>
                                        {others.map((v, i) => <td key={i} className={cn("p-5", valueColour(v))}>{v}</td>)}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Reveal>
            </Band>
        </>
    );
}
