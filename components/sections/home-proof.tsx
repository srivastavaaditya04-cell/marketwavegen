import { Band, CtaLink } from "@/components/site/kit";
import { Reveal } from "@/components/site/motion";

// Text copied from the "Homepage: proof" design in "2412 suggestion.docx".
// The IBM result and the company names were struck out in "2612 - Final Touch Down.docx".
export function HomeProof() {
    return (
        <Band glow="split">
            <Reveal>
                <div className="rounded-[32px] md:rounded-[40px] bg-black border border-white/15 text-white p-7 md:p-12 flex flex-col md:flex-row md:items-center justify-between gap-8">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold leading-tight mb-3">See what we would find for you</h2>
                        <p className="text-lg text-white/70">Tell us who you sell to. We will send sample target data.</p>
                    </div>
                    <CtaLink href="#discuss" className="shrink-0">Request sample data</CtaLink>
                </div>
            </Reveal>
        </Band>
    );
}
