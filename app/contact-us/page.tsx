import { Calendar, Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Accent, IconTile, PageHero, PageShell } from "@/components/site/kit";
import { CampaignForm } from "@/components/site/campaign-form";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(
    "/contact-us",
    "Contact Market Wavegen | Discuss Your B2B Campaign",
    "Talk to Market Wavegen about your audience, markets and goals. Email sales@marketwavegen.com or use the form."
);

const linkClass = "text-ink font-semibold underline underline-offset-4 decoration-ink/30 hover:text-brand-cyan";

export default function ContactPage() {
    return (
        <PageShell>
            <PageHero
                title={<>Discuss <Accent>your campaign.</Accent></>}
                subheading="Tell us who you want to reach and what you need the program to achieve. A member of the team will respond."
            />
            <Container className="pb-20 md:pb-28">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-16">
                    <div className="lg:col-span-7"><CampaignForm source="Contact Form" withServices /></div>
                    <div className="lg:col-span-5 space-y-6">
                        <section className="rounded-[2rem] border surface surface-yellow p-7 md:p-9">
                            <h2 className="text-2xl font-bold mb-4">What happens next</h2>
                            <p className="text-lg text-ink/70 leading-relaxed">We review your note, arrange a call if it looks like a fit, and then outline how we would approach the program.</p>
                        </section>
                        <section className="overflow-hidden rounded-[2rem] border surface surface-blue">
                            <div className="relative h-44">
                                <Image src="/images/office/pune.png" alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover object-[50%_60%]" />
                            </div>
                            <div className="p-7 md:p-9">
                            <h2 className="text-2xl font-bold mb-6">Contact details</h2>
                            <dl className="space-y-5 text-base sm:text-lg text-ink/70">
                                <div className="flex items-center gap-4"><IconTile icon={Mail} tone="cyan" className="w-12 h-12" /><div className="min-w-0 break-words"><dt className="text-sm">Email</dt><dd><a href="mailto:sales@marketwavegen.com" className={linkClass}>sales@marketwavegen.com</a></dd></div></div>
                                <div className="flex items-center gap-4"><IconTile icon={Phone} tone="yellow" className="w-12 h-12" /><div className="min-w-0 break-words"><dt className="text-sm">Phone</dt><dd><a href="tel:+17179738159" className={linkClass}>+1 (717) 973-8159</a></dd></div></div>
                                <div className="flex items-center gap-4"><IconTile icon={MapPin} tone="blue" className="w-12 h-12" /><div className="min-w-0 break-words"><dt className="text-sm">Office</dt><dd className="text-ink">Office No. 1-BB, Cerebrum IT Park, Kalyani Nagar, Pune, Maharashtra 411014, India</dd></div></div>
                            </dl>
                            </div>
                        </section>
                        <section className="rounded-[2rem] border surface surface-cyan p-7 md:p-9">
                            <ul className="space-y-4 text-lg">
                                <li>
                                    <a href="https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ1LRerQzILalOQbfT9l5lWQ6abwrkk6n45IbqR_cPsf8tH09a8kVlButSqrKMTkMo1De-h8vUdB" target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-3 ${linkClass}`}>
                                        <Calendar className="w-5 h-5 text-brand-cyan" aria-hidden /> Book a Meeting
                                    </a>
                                </li>
                                <li>
                                    <a href="https://wa.me/+919077000077" target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-3 ${linkClass}`}>
                                        <MessageSquare className="w-5 h-5 text-brand-cyan" aria-hidden /> Instant Chat
                                    </a>
                                </li>
                            </ul>
                        </section>
                    </div>
                </div>
            </Container>
        </PageShell>
    );
}
