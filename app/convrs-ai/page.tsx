import { Check } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Accent, Band, CtaLink, Heading, PageShell } from "@/components/site/kit";
import { Reveal } from "@/components/site/motion";
import { CONTACT_PATH } from "@/lib/paths";
import { pageMetadata } from "@/lib/page-metadata";

// Text copied from the two "Convrs AI page" designs in "2412 suggestion.docx", with the name written ConvrsAI.
// Left out until Sir confirms: the "Talk to the AI agent" button and "Questions buyers ask" (the design has no answers).
export const metadata = pageMetadata(
    "/convrs-ai",
    "ConvrsAI: Know a lead is real before sales calls | Market Wavegen",
    "ConvrsAI researches each lead, confirms by email, then calls to ask if they are interested. Your team only gets the ones that pass."
);

const checks = [["Company and job title", "Match"], ["Confirmation email", "Delivered"], ["Voice call", "Answered, 1m 48s"]];
const stops = [
    ["Wrong numbers", "Found by the call, not by your rep."],
    ["Wrong people", "Titles and companies are checked first."],
    ["\"I never filled this form\"", "The email and call remind them."],
];
const steps = [
    ["1. Research", "Looks up the company, its size and industry, and the person's job title using live web sources.", "bg-[#33b5ff]"],
    ["2. Email", "Sends a confirmation that names the guide or webinar they asked for.", "bg-[#0158e6]"],
    ["3. AI voice call", "Confirms the number works, asks about their interest and notes any objections.", "bg-ink"],
];
const receives = ["Summary of the call", "Interest level and timing", "Objections raised", "Checked company and job title", "Confidence score"];

export default function ConvrsAiPage() {
    return (
        <PageShell>
            <Container className="pb-16 md:pb-24 grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] gap-12 lg:gap-16 items-center">
                <Reveal>
                    <h1 className="text-4xl md:text-6xl font-bold leading-[1.08] mb-7">Know a lead is real <Accent>before sales calls</Accent></h1>
                    <p className="text-lg md:text-xl text-ink/70 leading-relaxed max-w-2xl mb-9">ConvrsAI researches each lead, confirms by email, then calls to ask if they are interested. Your team only gets the ones that pass.</p>
                    <CtaLink href={CONTACT_PATH}>Book a demo</CtaLink>
                </Reveal>
                <Reveal from="scale" delay={0.2}>
                    <div className="rounded-[32px] bg-white text-[#0b1220] border border-[#0158e6]/20 shadow-[0_30px_80px_-30px_rgba(51,181,255,0.6)] p-6 sm:p-9 max-w-xl lg:ml-auto">
                        <p className="text-2xl font-bold">Emily Carter</p>
                        <p className="text-[#4b5563] mb-6">IT Director, Example Logistics</p>
                        <dl>
                            {checks.map(([k, v]) => (
                                <div key={k} className="flex flex-wrap justify-between gap-x-4 gap-y-1 border-t border-[#0b1220]/15 py-4"><dt>{k}</dt><dd className="font-bold text-[#1f7a3d]">{v}</dd></div>
                            ))}
                        </dl>
                        <div className="rounded-2xl bg-[#edf2fb] p-5 mt-2 mb-6">
                            <p className="font-bold mb-1">What the lead said</p>
                            <p className="leading-relaxed">Read the guide. Comparing vendors now. Wants a call next week.</p>
                        </div>
                        <p className="inline-block rounded-full bg-[#efef39] px-4 py-1.5 font-bold">Ready for sales</p>
                    </div>
                </Reveal>
            </Container>

            <Band glow="wash" className="md:py-20">
                <Heading caps={false} className="mb-10 md:mb-14 [&_h2]:md:text-5xl">What it <Accent tone="warm">stops</Accent></Heading>
                <ul className="grid md:grid-cols-3 gap-6 md:gap-8">
                    {stops.map(([t, d], i) => (
                        <li key={t}><Reveal delay={i * 0.1} className="h-full"><div className="glass glass-hover h-full rounded-[32px] p-8 transition-all duration-500">
                            <h3 className="text-xl md:text-2xl font-bold mb-3">{t}</h3><p className="text-lg text-ink/70 leading-relaxed">{d}</p>
                        </div></Reveal></li>
                    ))}
                </ul>
            </Band>

            <Band glow="split" className="md:py-20">
                <Heading caps={false} className="mb-10 md:mb-14 [&_h2]:md:text-5xl">Three checks, <Accent>in this order</Accent></Heading>
                <ol className="grid md:grid-cols-3 gap-10 md:gap-8">
                    {steps.map(([t, d, bar], i) => (
                        <li key={t}><Reveal delay={i * 0.15}>
                            <span aria-hidden className={`block h-1.5 rounded-full mb-6 ${bar}`} />
                            <h3 className="text-2xl font-bold mb-3">{t}</h3><p className="text-lg text-ink/70 leading-relaxed">{d}</p>
                        </Reveal></li>
                    ))}
                </ol>
                <Reveal className="mt-16 md:mt-24">
                    <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center rounded-[32px] md:rounded-[40px] bg-black border border-white/15 text-white p-7 md:p-14">
                        <div>
                            <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-5">What your sales team receives</h2>
                            <p className="text-lg text-white/70 leading-relaxed">Everything they need for the first conversation, attached to the lead.</p>
                        </div>
                        <ul className="space-y-4">
                            {receives.map((r, i) => (
                                <li key={r} className="flex items-center gap-4 text-lg md:text-xl font-semibold"><span aria-hidden className="w-8 h-8 shrink-0 rounded-full bg-[#0158e6] flex items-center justify-center a-beat" style={{ animationDelay: `${i * 0.4}s` }}><Check className="w-4 h-4" strokeWidth={3} /></span>{r}</li>
                            ))}
                        </ul>
                    </div>
                </Reveal>
            </Band>
        </PageShell>
    );
}
