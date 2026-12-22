import { ArrowUpRight, Calendar, Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Spotlight } from "@/components/ui/spotlight-new";
import { Accent, Band, Heading, PageShell } from "@/components/site/kit";
import { CampaignForm } from "@/components/site/campaign-form";
import { Reveal } from "@/components/site/motion";
import { LiveIcon } from "@/components/site/visuals";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(
    "/contact-us",
    "Contact Market Wavegen | Discuss Your B2B Campaign",
    "Talk to Market Wavegen about your audience, markets and goals. Email sales@marketwavegen.com or use the form."
);

const quick = [
    { title: "Book a Meeting", icon: Calendar, tone: "cyan" as const, href: "https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ1LRerQzILalOQbfT9l5lWQ6abwrkk6n45IbqR_cPsf8tH09a8kVlButSqrKMTkMo1De-h8vUdB" },
    { title: "Instant Chat", icon: MessageSquare, tone: "yellow" as const, href: "https://wa.me/+919077000077" },
];

const tile = "group glass relative overflow-hidden h-full flex flex-col justify-between rounded-[2.5rem] p-6 md:p-8 transition-all duration-500";

export default function ContactPage() {
    return (
        <PageShell>
            <div className="absolute inset-x-0 top-0 h-[80vh] -mt-28 md:-mt-40 overflow-hidden pointer-events-none"><Spotlight /></div>
            <Container className="relative pt-6 md:pt-10 pb-16 md:pb-24">
                <Reveal className="flex flex-col items-center text-center">
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-wide leading-[0.95] mb-8">Discuss<br /><Accent>your campaign.</Accent></h1>
                    <p className="text-xl md:text-2xl text-ink/65 max-w-3xl font-light leading-relaxed">Tell us who you want to reach and what you need the program to achieve. A member of the team will respond.</p>
                </Reveal>
            </Container>

            <Container className="relative pb-12 md:pb-16">
                <h2 className="sr-only">Contact details</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-4 lg:gap-6">
                    <Reveal className="md:col-span-2 md:row-span-2 min-w-0">
                        <div className={tile}>
                            <div className="relative h-56 md:h-80 rounded-3xl overflow-hidden mb-8">
                                <Image src="/images/office/pune.png" alt="" fill sizes="(min-width: 768px) 60vw, 100vw" className="object-cover object-[50%_60%] transition-transform duration-700 group-hover:scale-105" />
                                <span className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                                <span aria-hidden className="absolute right-5 top-5 w-12 h-12 rounded-full bg-[#0158e6] text-white flex items-center justify-center"><i className="absolute inset-0 rounded-full border border-[#33b5ff] a-ring" /><MapPin className="w-6 h-6 a-float" /></span>
                            </div>
                            <div>
                                <h3 className="text-xl md:text-2xl font-bold mb-3">Office</h3>
                                <p className="text-ink/65 leading-relaxed">Office No. 1-BB, Cerebrum IT Park, Kalyani Nagar, Pune, Maharashtra 411014, India</p>
                            </div>
                        </div>
                    </Reveal>
                    <Reveal delay={0.1} className="min-w-0">
                        <a href="mailto:sales@marketwavegen.com" className={tile}>
                            <LiveIcon icon={Mail} move="ring" className="mb-8" />
                            <span><h3 className="text-xl md:text-2xl font-bold mb-2">Email</h3><span className="block text-ink/75 break-words">sales@marketwavegen.com</span></span>
                        </a>
                    </Reveal>
                    <Reveal delay={0.2} className="min-w-0">
                        <a href="tel:+17179738159" className={tile}>
                            <LiveIcon icon={Phone} tone="yellow" move="ring" delay={0.8} className="mb-8" />
                            <span><h3 className="text-xl md:text-2xl font-bold mb-2">Phone</h3><span className="block text-ink/75">+1 (717) 973-8159</span></span>
                        </a>
                    </Reveal>
                </div>
            </Container>

            <Band glow="wash" className="blueprint">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
                    <div className="min-w-0">
                        <Heading className="mb-8">What <br className="hidden md:block" /><Accent>happens next</Accent></Heading>
                        <Reveal><p className="text-lg md:text-xl text-ink/65 border-l-2 border-[#efef39] pl-6 font-light leading-relaxed">We review your note, arrange a call if it looks like a fit, and then outline how we would approach the program.</p></Reveal>
                        <div className="grid sm:grid-cols-2 gap-6 mt-12">
                            {quick.map((q, i) => (
                                <Reveal key={q.title} delay={i * 0.1}>
                                    <a href={q.href} target="_blank" rel="noopener noreferrer" className="group glass block rounded-3xl p-6 md:p-8 transition-all duration-300 hover:scale-[1.03]">
                                        <LiveIcon icon={q.icon} tone={q.tone} move={i ? "float" : "ring"} delay={i * 0.7} className="mb-6" />
                                        <span className="flex items-center justify-between text-xl font-bold">{q.title}<ArrowUpRight className="w-5 h-5 text-brand-yellow" aria-hidden /></span>
                                    </a>
                                </Reveal>
                            ))}
                        </div>
                    </div>
                    <Reveal delay={0.1} className="min-w-0"><CampaignForm source="Contact Form" withServices /></Reveal>
                </div>
            </Band>
        </PageShell>
    );
}
