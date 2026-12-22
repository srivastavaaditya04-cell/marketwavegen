import Link from "next/link";
import { ArrowUpRight, Briefcase } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Accent } from "@/components/site/kit";
import { Reveal } from "@/components/site/motion";
import { LiveIcon } from "@/components/site/visuals";
import { openJobs } from "@/data/careers";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(
    "/careers",
    "Careers at Market Wavegen | B2B Demand Generation",
    "Join Market Wavegen's team. See current roles in B2B demand generation, campaign operations and marketing."
);

export default function CareersPage() {
    const jobs = openJobs();

    return (
        <div className="relative min-h-screen w-full bg-page text-ink overflow-hidden antialiased pt-28 md:pt-40 pb-16 md:pb-24">
            <div className="absolute inset-0 glow-page [mask-image:linear-gradient(to_bottom,black_40%,transparent)] pointer-events-none" />

            <Container className="relative z-10">
                <Reveal className="max-w-5xl mx-auto text-center mb-14 md:mb-20">
                    <h1 className="text-4xl md:text-7xl font-black tracking-tight leading-[1.05] text-balance mb-8">Work with the team <Accent>behind Market Wavegen.</Accent></h1>
                    <p className="max-w-3xl mx-auto text-lg md:text-xl text-ink/65 leading-relaxed">We are a B2B demand generation company based in Pune, India, working with marketing teams across regions. If you want to work on campaigns, data, qualification or marketing technology, see the roles below.</p>
                </Reveal>

                {/* Open positions */}
                <section className="max-w-4xl mx-auto" aria-labelledby="open-positions">
                    <h2 id="open-positions" className="text-sm font-bold uppercase tracking-widest text-ink/60 mb-6 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#efef39] a-blink" />
                        Open roles
                    </h2>

                    {jobs.length === 0 ? (
                        <p className="rounded-2xl border border-ink/10 bg-ink/5 p-8 text-ink/60 text-lg">
                            There are no open positions right now.
                        </p>
                    ) : (
                        <ul className="space-y-4">
                            {jobs.map((job) => (
                                <li key={job.slug}>
                                    <Link
                                        href={`/careers/${job.slug}`}
                                        className="group flex flex-col md:flex-row md:items-center gap-4 md:gap-8 glass rounded-3xl p-6 md:p-8 transition-all duration-300"
                                    >
                                        <LiveIcon icon={Briefcase} move="ring" />
                                        <div className="flex-1 min-w-0">
                                            <p className="text-[10px] font-bold uppercase tracking-widest text-brand-cyan mb-2">{job.type}</p>
                                            <h3 className="text-2xl md:text-3xl font-bold text-ink mb-2">{job.title}</h3>
                                            <p className="text-ink/60">{job.summary}</p>
                                        </div>
                                        <span className="inline-flex items-center gap-2 shrink-0 rounded-full bg-[#0158e6] text-white px-6 py-3 font-bold text-sm uppercase tracking-wider group-hover:bg-[#33b5ff] transition-colors">
                                            View &amp; apply <ArrowUpRight className="w-4 h-4" />
                                        </span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>
            </Container>
        </div>
    );
}
