import { ClipboardCheck, Crosshair, Handshake, Layers, MessagesSquare, RefreshCw } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Accent, Band, Closing, CtaLink, Heading, IconTile, PageHero, PageShell, SURFACES, TONES } from "@/components/site/kit";
import { CONTACT_PATH } from "@/lib/paths";
import { pageMetadata } from "@/lib/page-metadata";
import { cn } from "@/lib/utils";

// Same order as steps
const icons = [Crosshair, ClipboardCheck, Layers, MessagesSquare, Handshake, RefreshCw];

export const metadata = pageMetadata(
    "/how-we-work",
    "How We Run B2B Demand Generation Programs | Market Wavegen",
    "The six steps behind a Market Wavegen program: audience definition, data validation, channel planning, qualification, handoff and review."
);

const steps = [
    { title: "Define the audience and objective.", text: "We agree who you want to reach, what a qualified conversation means to your sales team, and how success will be measured. This includes ideal customer profile and the buying group inside each account." },
    { title: "Validate the data.", text: "Contact, role and organization details are checked before outreach begins. Consent and regional requirements are confirmed for each market." },
    { title: "Plan channels and content.", text: "We choose the combination of email, voice and content channels that suits the audience and the asset and prepare the messaging." },
    { title: "Engage and qualify.", text: "Outreach goes out. Responses are followed up by people who confirm interest, project context and timing before anything reaches sales." },
    { title: "Hand off with context.", text: "Handoffs sales can act on, with the context in front of them." },
    { title: "Review and refine.", text: "We review results with you against the agreed measures and adjust audience, messaging or channel mix for the next round." },
];

export default function HowWeWorkPage() {
    return (
        <PageShell>
            <PageHero
                title={<>A program you can follow from <Accent>first contact to handoff.</Accent></>}
                subheading="Every program runs through the same six steps, with agreed definitions at the start and reporting throughout."
            >
                <CtaLink href={CONTACT_PATH}>Request a Consultation</CtaLink>
            </PageHero>

            <Container className="pb-16 md:pb-24">
                <ol className="relative space-y-6">
                    <div className="hidden md:block absolute left-7 top-10 bottom-10 w-0.5 bg-gradient-to-b from-[#0158e6] via-[#33b5ff] to-[#efef39]" aria-hidden />
                    {steps.map((s, i) => (
                        <li key={s.title} className="relative md:pl-24">
                            <span className="md:absolute md:left-0 md:top-10 flex items-center justify-center w-14 h-14 mb-4 md:mb-0 rounded-2xl bg-[#efef39] text-black text-2xl font-bold tabular-nums shadow-[0_0_30px_rgba(239,239,57,0.35)]" aria-hidden>{i + 1}</span>
                            <div className={cn("grid lg:grid-cols-2 gap-5 lg:gap-14 lg:items-center rounded-[2rem] border p-7 md:p-10 transition-colors", SURFACES[TONES[i % 3]])}>
                            <div className="flex items-start gap-5">
                            <IconTile icon={icons[i]} tone={TONES[i % 3]} />
                            <h2 className="self-center text-2xl md:text-3xl font-bold leading-snug">{s.title}</h2>
                            </div>
                            <p className="text-lg text-ink/75 leading-relaxed">{s.text}</p>
                            </div>
                        </li>
                    ))}
                </ol>
            </Container>

            <Band glow="wash">
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-20">
                    <Heading>What <Accent tone="warm">you will see</Accent></Heading>
                    <p className="text-lg text-ink/75 leading-relaxed">Reporting is agreed at the start and delivered on a regular rhythm. It shows what was sent, who responded, how contacts were qualified and what was handed to sales, using the definitions you approved.</p>
                </div>
            </Band>

            <Closing heading="Ask to see how a program would run." body="We can walk through the steps, quality checks and reporting using your audience and markets." button="Request a Consultation" />
        </PageShell>
    );
}
