import Link from "next/link";
import { BarChart3, FileText, Globe, MessagesSquare, Target, Users } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Accent, Closing, CtaLink, IconTile, PageHero, PageShell, SURFACES, TONES } from "@/components/site/kit";
import { serviceItems } from "@/data/services-content";
import { solutionItems } from "@/data/solutions-content";
import { CONTACT_PATH } from "@/lib/paths";
import { pageMetadata } from "@/lib/page-metadata";
import { cn } from "@/lib/utils";

// Same order as solutionItems
const icons = [Globe, MessagesSquare, Target, Users, FileText, BarChart3];

export const metadata = pageMetadata(
    "/solutions",
    "B2B Marketing Solutions by Objective | Market Wavegen",
    "See how Market Wavegen supports market entry, regional campaigns, account programs, content-led marketing and marketing capacity for B2B teams."
);

const serviceTitle = (id: string) => serviceItems.find((s) => s.id === id)!.title;

export default function SolutionsPage() {
    return (
        <PageShell>
            <PageHero
                title={<>Start with the objective. <Accent>We will build the program.</Accent></>}
                subheading="Solutions show how Market Wavegen's services combine to address a specific marketing challenge. Find the one closest to yours."
            >
                <CtaLink href={CONTACT_PATH}>Build Your Demand Generation Strategy</CtaLink>
            </PageHero>

            <Container className="space-y-6 md:space-y-8">
                {solutionItems.map((s, i) => (
                    <section key={s.id} id={s.id} className={cn("relative overflow-hidden scroll-mt-28 rounded-[2.5rem] border p-7 md:p-12 transition-colors", SURFACES[TONES[i % 3]])}>
                        <IconTile icon={icons[i]} tone={TONES[i % 3]} className="mb-7" />
                        <h2 className="max-w-4xl text-2xl md:text-4xl font-bold leading-tight text-balance mb-4">
                            <span className={TONES[i % 3] === "yellow" ? "text-brand-yellow" : "text-brand-cyan"}>{i + 1}.</span> {s.title}
                        </h2>
                        <p className="max-w-3xl text-lg text-ink/80 mb-10"><strong className="text-ink">For:</strong> {s.forWho}</p>
                        <div className="grid lg:grid-cols-2 gap-8 lg:gap-14">
                            <div className="space-y-8">
                                <div>
                                    <h3 className="font-bold mb-2 text-brand-yellow">The challenge</h3>
                                    <p className="text-ink/70 leading-relaxed">{s.challenge}</p>
                                </div>
                                <div>
                                    <h3 className="font-bold mb-2 text-brand-cyan">Our approach</h3>
                                    <p className="text-ink/70 leading-relaxed">
                                        {s.approach.endsWith("see Technology.") ? (
                                            <>{s.approach.replace("Technology.", "")}<Link href="/technology#intentpulse" className="text-brand-cyan underline underline-offset-4">Technology</Link>.</>
                                        ) : s.approach}
                                    </p>
                                </div>
                            </div>
                            <div className="space-y-8">
                                <div>
                                    <h3 className="font-bold mb-2 text-brand-cyan">Services involved</h3>
                                    <ul className="space-y-1">
                                        {s.services.map((id) => (
                                            <li key={id}><Link href={`/our-services#${id}`} className="text-brand-cyan underline-offset-4 hover:underline">{serviceTitle(id)}</Link></li>
                                        ))}
                                    </ul>
                                </div>
                                <div>
                                    <h3 className="font-bold mb-2 text-brand-cyan">What to expect</h3>
                                    <p className="text-ink/70 leading-relaxed">{s.expect}</p>
                                </div>
                                <CtaLink href={CONTACT_PATH} variant="secondary">{s.cta}</CtaLink>
                            </div>
                        </div>
                    </section>
                ))}
            </Container>

            <Closing heading="Tell us the objective." body="We will suggest a combination of services and explain how we would report on it." button="Build Your Demand Generation Strategy" />
        </PageShell>
    );
}
