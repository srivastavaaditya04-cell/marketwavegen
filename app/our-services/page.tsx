import Link from "next/link";
import { CheckCircle2, Cpu, Crosshair, FileText, Globe, Layers, Mail, Megaphone, PhoneCall, Target, Users } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Accent, Closing, CtaLink, FaqBand, Label, PageHero, PageShell } from "@/components/site/kit";
import { Reveal } from "@/components/site/motion";
import { LiveIcon, type Move } from "@/components/site/visuals";
import { serviceItems, servicesPageFaq } from "@/data/services-content";
import { pageMetadata } from "@/lib/page-metadata";

// Same order as serviceItems
const icons = [Megaphone, Users, FileText, Target, Layers, Mail, PhoneCall, Crosshair, Globe, Cpu];
const moves: Move[] = ["ring", "beat", "float", "beat", "float", "ring", "ring", "look", "spin", "beat"];

export const metadata = pageMetadata(
    "/our-services",
    "B2B Demand Generation Services | Market Wavegen",
    "Demand generation, ABM, content syndication, email, telemarketing and lead qualification, delivered across regions with clear reporting."
);

export default function ServicesPage() {
    return (
        <PageShell>
            <PageHero
                title={<>Demand generation services for<br /><Accent>B2B marketing teams.</Accent></>}
                lead="Ten services that can run on their own or as one coordinated program."
                body="Each is delivered by our team, qualified through conversation where it applies, and reported on in the same format."
            >
                <CtaLink href="#capabilities">Explore Our Capabilities</CtaLink>
                <p className="mt-8 text-ink/65">
                    Services describe what we deliver. To see how they combine around a specific objective, go to{" "}
                    <Link href="/solutions" className="font-semibold text-brand-cyan underline underline-offset-4">Solutions</Link>.
                </p>
            </PageHero>

            <Container id="capabilities" className="scroll-mt-28 mb-8 md:mb-10">
                <nav aria-label="Services on this page" className="glass rounded-2xl p-6">
                    <ol className="flex flex-wrap gap-2.5">
                        {serviceItems.map((s, i) => (
                            <li key={s.id}>
                                <a href={`#${s.id}`} className="block px-4 py-2 bg-page/40 border border-ink/15 rounded-full text-sm font-medium text-ink/80 hover:border-brand-cyan hover:text-brand-cyan transition-colors">
                                    <span className="font-mono text-brand-cyan mr-1.5">{i + 1}</span>{s.title}
                                </a>
                            </li>
                        ))}
                    </ol>
                </nav>
            </Container>

            <Container className="grid md:grid-cols-2 gap-6 lg:gap-8 pb-8">
                {serviceItems.map((s, i) => (
                    <Reveal key={s.id} delay={(i % 2) * 0.1} className="h-full">
                        <section id={s.id} className="group glass glass-hover scroll-mt-28 h-full flex flex-col rounded-3xl p-6 md:p-8 transition-all duration-300">
                            <div className="flex justify-between items-start mb-6">
                                <span aria-hidden className="px-3 py-1 bg-ink/5 text-ink/60 rounded-lg text-sm font-mono font-bold border border-ink/10 group-hover:text-brand-cyan group-hover:border-[#33b5ff]/40 group-hover:bg-[#33b5ff]/10 transition-colors">
                                    {String(i + 1).padStart(2, "0")}.
                                </span>
                                <LiveIcon icon={icons[i]} move={moves[i]} tone={i % 3 === 1 ? "yellow" : "cyan"} delay={i * 0.4} />
                            </div>
                            <h2 className="text-2xl md:text-3xl font-bold text-ink mb-3 leading-tight group-hover:text-brand-cyan transition-colors">{s.title}</h2>
                            <p className="text-ink/80 leading-relaxed mb-8">{s.what}</p>

                            <Label>Challenge it addresses</Label>
                            <p className="text-ink/75 leading-relaxed">{s.challenge}</p>
                            <div className="h-px w-full bg-ink/10 my-6" />
                            <Label tone="blue">How we support it</Label>
                            <p className="text-ink/90 leading-relaxed mb-6">{s.support}</p>
                            <Label className="mb-3">Use cases</Label>
                            <ul className="flex flex-wrap gap-2 mb-8">
                                {s.useCases.map((u) => <li key={u} className="px-3 py-1.5 bg-page/40 border border-ink/15 rounded-2xl text-sm text-ink/80">{u}</li>)}
                            </ul>
                            <div className="mt-auto">
                                <div className="bg-page/40 rounded-xl p-5 border border-ink/10 mb-6">
                                    <Label tone="cyan" className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 a-beat" aria-hidden /> Potential outcomes</Label>
                                    <p className="text-ink/90 font-medium leading-relaxed">{s.outcomes}</p>
                                </div>
                                <CtaLink href={s.cta.href} variant="secondary">{s.cta.label}</CtaLink>
                            </div>
                        </section>
                    </Reveal>
                ))}
            </Container>

            <FaqBand items={servicesPageFaq} heading="Services FAQ" />
            <Closing heading="Not sure which service fits?" body="Describe the objective and we will recommend a combination." button="Discuss Your Campaign" />
        </PageShell>
    );
}
