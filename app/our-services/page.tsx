import Link from "next/link";
import { Cpu, Crosshair, FileText, Globe, Layers, Mail, Megaphone, PhoneCall, Target, Users } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Accent, Closing, CtaLink, FaqBand, IconTile, PageHero, PageShell, SURFACES, TONES } from "@/components/site/kit";
import { serviceItems, servicesPageFaq } from "@/data/services-content";
import { pageMetadata } from "@/lib/page-metadata";
import { cn } from "@/lib/utils";

// Same order as serviceItems
const icons = [Megaphone, Users, FileText, Target, Layers, Mail, PhoneCall, Crosshair, Globe, Cpu];

export const metadata = pageMetadata(
    "/our-services",
    "B2B Demand Generation Services | Market Wavegen",
    "Demand generation, ABM, content syndication, email, telemarketing and lead qualification, delivered across regions with clear reporting."
);

export default function ServicesPage() {
    return (
        <PageShell>
            <PageHero
                title={<>Demand generation services for <Accent>B2B marketing teams.</Accent></>}
                subheading="Ten services that can run on their own or as one coordinated program. Each is delivered by our team, qualified through conversation where it applies, and reported on in the same format."
            >
                <CtaLink href="#capabilities">Explore Our Capabilities</CtaLink>
                <p className="mt-8 text-ink/70">
                    Services describe what we deliver. To see how they combine around a specific objective, go to{" "}
                    <Link href="/solutions" className="font-semibold text-brand-cyan underline underline-offset-4">Solutions</Link>.
                </p>
            </PageHero>

            <Container className="scroll-mt-28" id="capabilities">
                <nav aria-label="Services on this page" className="rounded-[2rem] border surface surface-blue p-6 md:p-10">
                    <ol className="grid sm:grid-cols-2 gap-x-12">
                        {serviceItems.map((s, i) => (
                            <li key={s.id}>
                                <a href={`#${s.id}`} className="flex gap-4 py-3 text-lg font-semibold hover:text-brand-cyan transition-colors">
                                    <span className="w-6 text-brand-cyan tabular-nums">{i + 1}</span>{s.title}
                                </a>
                            </li>
                        ))}
                    </ol>
                </nav>
            </Container>

            <Container className="pt-6 md:pt-8 space-y-6 md:space-y-8">
                {serviceItems.map((s, i) => (
                    <section key={s.id} id={s.id} className={cn("scroll-mt-24 rounded-[2rem] border p-7 md:p-12 transition-colors", SURFACES[TONES[i % 3]])}>
                        <div className="grid lg:grid-cols-12 gap-8 lg:gap-14">
                            <div className="lg:col-span-5">
                                <IconTile icon={icons[i]} tone={TONES[i % 3]} className="mb-7" />
                                <h2 className="text-3xl md:text-4xl font-bold leading-tight mb-5">
                                    <span className={TONES[i % 3] === "yellow" ? "text-brand-yellow" : "text-brand-cyan"}>{i + 1}.</span> {s.title}
                                </h2>
                                <p className="text-lg text-ink/80 leading-relaxed mb-8">{s.what}</p>
                                <CtaLink href={s.cta.href} variant="secondary">{s.cta.label}</CtaLink>
                            </div>
                            <dl className="lg:col-span-7 grid md:grid-cols-2 gap-x-10 gap-y-8">
                                <div>
                                    <dt className="font-bold mb-2 text-brand-yellow">Challenge it addresses</dt>
                                    <dd className="text-ink/70 leading-relaxed">{s.challenge}</dd>
                                </div>
                                <div>
                                    <dt className="font-bold mb-2 text-brand-cyan">How we support it</dt>
                                    <dd className="text-ink/70 leading-relaxed">{s.support}</dd>
                                </div>
                                <div>
                                    <dt className="font-bold mb-2 text-brand-cyan">Use cases</dt>
                                    <dd>
                                        <ul className="list-disc pl-5 space-y-1 text-ink/70 leading-relaxed marker:text-brand-cyan">
                                            {s.useCases.map((u) => <li key={u}>{u}</li>)}
                                        </ul>
                                    </dd>
                                </div>
                                <div>
                                    <dt className="font-bold mb-2 text-brand-cyan">Potential outcomes</dt>
                                    <dd className="text-ink/70 leading-relaxed">{s.outcomes}</dd>
                                </div>
                            </dl>
                        </div>
                    </section>
                ))}
            </Container>

            <FaqBand items={servicesPageFaq} heading="Services FAQ" />
            <Closing heading="Not sure which service fits?" body="Describe the objective and we will recommend a combination." button="Discuss Your Campaign" />
        </PageShell>
    );
}
