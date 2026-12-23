import Link from "next/link";
import { PhoneCall } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Accent, Closing, CtaLink, Label, Outcome, PageHero, PageShell, ZigZag } from "@/components/site/kit";
import { BarsPanel, ChecklistPanel, DocumentsPanel, FlowPanel, GlobePanel, PeoplePanel } from "@/components/site/visuals";
import { DataVisual, EmailVisual, LPVisual, MantechVisual } from "@/components/sections/solution-visuals";
import { serviceItems } from "@/data/services-content";
import { solutionItems } from "@/data/solutions-content";
import { figuresSource, solutionsData } from "@/data/solutions-data";
import { CONTACT_PATH } from "@/lib/paths";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(
    "/solutions",
    "B2B Marketing Solutions by Objective | Market Wavegen",
    "See how Market Wavegen supports market entry, regional campaigns, account programs, content-led marketing and marketing capacity for B2B teams."
);

const serviceTitle = (id: string) => serviceItems.find((s) => s.id === id)!.title;

// Same order as solutionItems. Labels are words from each solution's own text.
const visuals = [
    <GlobePanel key="0" labels={["Language", "Tone", "Timing"]} />,
    <ChecklistPanel key="1" labels={["Role", "Project context", "Timing"]} icon={PhoneCall} />,
    <PeoplePanel key="2" />,
    <FlowPanel key="3" labels={["List building", "Outreach", "Qualification"]} />,
    <DocumentsPanel key="4" labels={["White papers", "Research", "Webinars"]} />,
    <BarsPanel key="5" label="Campaign performance" />,
];

// Four rows kept from the original Solutions page (feedback of 23 Dec 2026)
const kept = [
    { id: "01", visual: <DataVisual /> },
    { id: "04", visual: <MantechVisual />, note: figuresSource },
    { id: "06", visual: <LPVisual /> },
    { id: "07", visual: <EmailVisual />, title: "Hyper-Personalized Email Marketing with OTP verification", extra: "When someone fills in a campaign form, we send a one-time code to their email. The form is accepted only after they enter the code, so the email address is confirmed before the lead reaches your team." },
].map((k) => ({ ...solutionsData.find((s) => s.id === k.id)!, ...k, title: k.title ?? solutionsData.find((s) => s.id === k.id)!.title, note: k.note, extra: k.extra }));

export default function SolutionsPage() {
    return (
        <PageShell>
            <PageHero
                title={<>Start with the objective.<br /><Accent>We will build the program.</Accent></>}
                lead="Solutions show how Market Wavegen's services combine to address a specific marketing challenge."
                body="Find the one closest to yours."
            >
                <CtaLink href={CONTACT_PATH}>Build Your Demand Generation Strategy</CtaLink>
            </PageHero>

            <Container className="flex flex-col gap-20 md:gap-32 pb-8 md:pb-16">
                {solutionItems.map((s, i) => (
                    <ZigZag key={s.id} index={i} id={s.id} visual={visuals[i]}>
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold text-ink leading-tight mb-3">{s.title}</h2>
                            <p className="text-lg text-brand-cyan"><strong>For:</strong> {s.forWho}</p>
                        </div>
                        <div className="space-y-5">
                            <div>
                                <Label tone="yellow">The challenge</Label>
                                <p className="text-ink/75 leading-relaxed">{s.challenge}</p>
                            </div>
                            <div>
                                <Label tone="blue">Our approach</Label>
                                <p className="text-ink/75 leading-relaxed">
                                    {s.approach.endsWith("see Technology.") ? (
                                        <>{s.approach.replace("Technology.", "")}<Link href="/technology#intentpulse" className="text-brand-cyan underline underline-offset-4">Technology</Link>.</>
                                    ) : s.approach}
                                </p>
                            </div>
                        </div>
                        <div className="glass rounded-2xl p-6">
                            <Label className="mb-4">Services involved</Label>
                            <ul className="flex flex-wrap gap-2">
                                {s.services.map((id) => (
                                    <li key={id}>
                                        <Link href={`/our-services#${id}`} className="block px-3 py-1.5 bg-page/40 border border-ink/15 rounded-full text-sm text-ink/80 hover:border-brand-cyan hover:text-brand-cyan transition-colors">
                                            {serviceItems.find((x) => x.id === id)!.title}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <Outcome label="What to expect">{s.expect}</Outcome>
                        <CtaLink href={CONTACT_PATH} variant="secondary">{s.cta}</CtaLink>
                    </ZigZag>
                ))}
                {kept.map((s, i) => (
                    <ZigZag key={s.id} index={solutionItems.length + i} visual={s.visual}>
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold text-ink leading-tight mb-3">{s.title}</h2>
                            <p className="text-lg text-brand-cyan">{s.subtitle}</p>
                            {s.note && <p className="mt-2 text-sm text-ink/60">{s.note}</p>}
                        </div>
                        <div className="glass rounded-2xl p-6">
                            <Label className="mb-4">{s.details.title}</Label>
                            <ul className="flex flex-wrap gap-2">
                                {s.details.items.map((item) => (
                                    <li key={item} className="px-3 py-1.5 bg-page/40 border border-ink/15 rounded-full text-sm text-ink/80">{item}</li>
                                ))}
                            </ul>
                        </div>
                        {s.extra && (
                            <div>
                                <Label tone="yellow">OTP verification</Label>
                                <p className="text-ink/75 leading-relaxed">{s.extra}</p>
                            </div>
                        )}
                        <Outcome label="You Get">{s.outcome}</Outcome>
                    </ZigZag>
                ))}
            </Container>

            <Closing heading="Tell us the objective." body="We will suggest a combination of services and explain how we would report on it." button="Build Your Demand Generation Strategy" />
        </PageShell>
    );
}
