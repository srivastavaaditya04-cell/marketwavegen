import { GrowBar } from "@/components/site/motion";
import { cn } from "@/lib/utils";

// The sample report picture in the "Click Tracker page: first screen" design, drawn in code so it stays sharp on every screen.
const scrolled: [string, number, string][] = [
    ["Hero", 100, "bg-[#dc3b45]"], ["Problem", 78, "bg-[#ea7a2c]"], ["How it works", 59, "bg-[#e2bd3a]"], ["Proof", 45, "bg-[#6cc070]"], ["Pricing", 37, "bg-[#45aab3]"], ["Final call to action", 21, "bg-[#4a72d6]"],
];
const problems = [["Slow replies", "Interested people wait hours and move on."], ["No visibility", "You cannot tell who read your offer."], ["Wasted spend", "Ads bring clicks that nobody follows up."]];
const steps = [["Connect", "Link your inbox and forms."], ["Qualify", "Hot leads surface first."], ["Book", "Calls land on your calendar."]];

function Reached({ pct, people, colour, className }: { pct: string; people: string; colour: string; className?: string }) {
    return (
        <span className={cn("inline-flex items-center gap-2 rounded-full border bg-white px-3 py-1 text-xs shadow-sm whitespace-nowrap", className)} style={{ borderColor: colour }}>
            <i aria-hidden className="w-2.5 h-2.5 rounded-full a-blink" style={{ backgroundColor: colour }} /><b>{pct} reached</b><span className="text-[#5b6472]">{people} people</span>
        </span>
    );
}

const side = "rounded-2xl border border-[#0b1220]/10 bg-white p-5";
const label = "text-xs font-bold uppercase tracking-wide text-[#5b6472] mb-3";

export function Heatmap() {
    return (
        <div className="rounded-[24px] md:rounded-[32px] overflow-hidden bg-[#f5f7fb] text-[#1d2433] text-sm border border-[#33b5ff]/30 shadow-[0_40px_100px_-40px_rgba(51,181,255,0.6)] lg:grid lg:grid-cols-[minmax(0,2.4fr)_minmax(0,1fr)]">
            <div className="flex flex-col">
                <div className="relative bg-[#f4d3d8] p-5 md:p-8">
                    <div className="flex items-center justify-between gap-4 mb-6">
                        <span className="flex items-center gap-2 font-bold"><i aria-hidden className="w-5 h-5 rounded bg-[#4a2c3d]" />Your Brand</span>
                        <span className="hidden md:flex gap-5 ml-auto text-xs text-[#5d4650]">{["Product", "How it works", "Pricing", "Contact"].map((n) => <span key={n}>{n}</span>)}</span>
                        <span className="rounded-lg border border-[#4a2c3d]/20 bg-white/30 px-3 py-1.5 text-xs font-bold">Book demo</span>
                    </div>
                    <div className="grid sm:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] gap-6 items-center">
                        <div>
                            <Reached pct="100%" people="104" colour="#dc3b45" className="mb-3" />
                            <p className="text-xs font-bold uppercase tracking-wide text-[#3b4a9a] mb-2">Spring offer</p>
                            <p className="text-2xl md:text-3xl font-bold tracking-tight leading-tight text-[#3c1f2c] mb-3">Fill your pipeline without spending more on ads</p>
                            <p className="text-[#5d4650] mb-5">Your headline and supporting line sit here, exactly as your visitors see them.</p>
                            <div className="flex flex-wrap gap-3">
                                <span className="rounded-lg bg-[#4e59b5] text-white px-5 py-2.5 font-semibold">Book demo</span>
                                <span className="relative rounded-lg border border-[#4a2c3d]/20 px-5 py-2.5 font-semibold">See pricing
                                    <i aria-hidden className="absolute -right-10 -top-8 w-24 h-24 rounded-full bg-[radial-gradient(circle,rgba(220,59,45,.55),transparent_70%)] a-beat" />
                                    <b className="absolute -right-6 -top-3 rounded-full bg-[#c23f1c] border border-white text-white text-xs px-2.5 py-0.5 whitespace-nowrap">9 clicks</b>
                                </span>
                            </div>
                        </div>
                        <div className="hidden sm:block rounded-2xl border border-[#4a2c3d]/10 bg-white/25 p-5">
                            <p className="text-xs text-[#5d4650] mb-3">Product preview</p>
                            {[90, 68, 52, 36].map((w, i) => <i key={w} aria-hidden className="block h-3 rounded-full bg-[#4e59b5] mb-2.5" style={{ width: `${w}%`, opacity: 1 - i * 0.2 }} />)}
                            <span aria-hidden className="grid grid-cols-2 gap-3 mt-4"><i className="h-10 rounded-lg bg-[#4a2c3d]/15" /><i className="h-10 rounded-lg bg-[#4a2c3d]/15" /></span>
                        </div>
                    </div>
                </div>
                <div className="bg-[#f8e2cd] border-t-2 border-dashed border-[#ea7a2c] p-5 md:p-8">
                    <div className="flex flex-col-reverse sm:flex-row items-start justify-between gap-3 mb-5">
                        <div><p className="text-xl md:text-2xl font-bold text-[#3f2a18]">Leads go cold before anyone follows up</p><p className="text-[#6b5236] mt-1">The problem, in your own words.</p></div>
                        <Reached pct="78%" people="81" colour="#ea7a2c" className="shrink-0" />
                    </div>
                    <div className="grid sm:grid-cols-3 gap-3">
                        {problems.map(([t, d]) => <div key={t} className="rounded-xl border border-[#6b5236]/20 p-4"><p className="font-bold mb-1">{t}</p><p className="text-[#6b5236]">{d}</p></div>)}
                    </div>
                </div>
                <div className="flex-1 bg-[#f8f1cb] border-t-2 border-dashed border-[#e2bd3a] p-5 md:p-8">
                    <div className="flex flex-col-reverse sm:flex-row items-start justify-between gap-3 mb-5">
                        <div><p className="text-xl md:text-2xl font-bold text-[#3b3415]">How it works</p><p className="text-[#665c2c] mt-1">Three steps from first click to booked call.</p></div>
                        <Reached pct="59%" people="61" colour="#e2bd3a" className="shrink-0" />
                    </div>
                    <div className="grid sm:grid-cols-3 gap-4">
                        {steps.map(([t, d], i) => <div key={t} className="flex gap-3"><span className="w-8 h-8 shrink-0 rounded-full bg-[#4f6fa8] text-white font-bold flex items-center justify-center">{i + 1}</span><span><b className="block">{t}</b><span className="text-[#665c2c]">{d}</span></span></div>)}
                    </div>
                </div>
            </div>
            <div className="p-4 md:p-5 grid gap-4 sm:max-lg:grid-cols-2 content-start">
                <div className={cn(side, "sm:max-lg:row-span-3")}>
                    <p className={label}>How far people scrolled</p>
                    <dl className="space-y-3">
                        {scrolled.map(([k, v, c], i) => <div key={k}><div className="flex justify-between mb-1.5"><dt>{k}</dt><dd className="font-bold">{v}%</dd></div><div className="h-2 rounded-full bg-[#0b1220]/10 overflow-hidden"><GrowBar value={v} delay={0.3 + i * 0.1} className={c} /></div></div>)}
                    </dl>
                </div>
                <div className={side}>
                    <p className={label}>Top clicks</p>
                    <dl><div className="flex justify-between gap-3 pb-2 border-b border-[#0b1220]/10"><dt>Book demo (bottom of page)</dt><dd className="font-bold">14</dd></div><div className="flex justify-between gap-3 pt-2"><dt>See pricing (top of page)</dt><dd className="font-bold">9</dd></div></dl>
                </div>
                <div className={side}><p className={label}>Biggest drop</p><p>22 points leave between the hero and the problem section.</p></div>
                <div className={cn(side, "bg-[#e3edfd]")}><p className={cn(label, "text-[#1f4fb8]")}>How to read this</p><p className="text-[#3f4a5e]">Colour bands show how far down the page people got, from red (everyone) to blue (few). Red badges are clicks on that button.</p></div>
            </div>
        </div>
    );
}
