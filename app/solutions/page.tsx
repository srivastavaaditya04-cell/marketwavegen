import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { PhoneCall } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Accent, Closing, CtaLink, Label, Outcome, PageHero, PageShell, PointsCard, ZigZag } from "@/components/site/kit";
import { Reveal } from "@/components/site/motion";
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
    { id: "07", visual: <EmailVisual /> },
].map((k) => ({ ...solutionsData.find((s) => s.id === k.id)!, ...k, note: k.note }));

// Pictures supplied in "2412 suggestion.docx". The alternative text is each picture's own heading.
const landingPictures = [
    { src: "/images/solutions/before-vs-after.png", width: 1016, height: 1426, alt: "Before vs After: From Generic to Hyper-Personalized Landing Pages" },
    { src: "/images/solutions/static-vs-dynamic.png", width: 972, height: 1032, alt: "Before: Static Landing Page. After: Hyper-Personalized Dynamic Landing Pages" },
];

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
                    <Fragment key={s.id}>
                    <ZigZag index={solutionItems.length + i} visual={s.visual}>
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold text-ink leading-tight mb-3">{s.title}</h2>
                            <p className="text-lg text-brand-cyan">{s.subtitle}</p>
                            {s.note && <p className="mt-2 text-sm text-ink/60">{s.note}</p>}
                        </div>
                        {s.details.items.some((x) => x.length > 45) ? <PointsCard label={s.details.title} items={s.details.items} /> : (
                            <div className="glass rounded-2xl p-6">
                                <Label className="mb-4">{s.details.title}</Label>
                                <ul className="flex flex-wrap gap-2">
                                    {s.details.items.map((item) => (
                                        <li key={item} className="px-3 py-1.5 bg-page/40 border border-ink/15 rounded-full text-sm text-ink/80">{item}</li>
                                    ))}
                                </ul>
                            </div>
                        )}
                        <Outcome label="You Get">{s.outcome}</Outcome>
                    </ZigZag>
                    {s.id === "06" && (
                        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-start max-w-5xl mx-auto w-full">
                            {landingPictures.map((p) => (
                                <Reveal key={p.src} from="scale">
                                    <a href={p.src} target="_blank" rel="noopener" className="glass glass-hover block rounded-3xl p-3 md:p-4 transition-all duration-500">
                                        <Image src={p.src} alt={p.alt} width={p.width} height={p.height} sizes="(min-width: 768px) 30rem, 100vw" className="w-full h-auto rounded-2xl" />
                                    </a>
                                </Reveal>
                            ))}
                        </div>
                    )}
                    </Fragment>
                ))}
            </Container>

            <Closing heading="Tell us the objective." body="We will suggest a combination of services and explain how we would report on it." button="Build Your Demand Generation Strategy" />
        </PageShell>
    );
}
