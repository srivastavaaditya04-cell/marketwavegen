"use client";

import { Fragment, useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown, BookOpen, Eye, FileText, Newspaper, PhoneCall, type LucideIcon } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/layout/theme-toggle";

type MenuLink = { name: string; href: string; icon: LucideIcon };

/** Desktop menu item with a panel of links that opens on hover or keyboard focus. */
function Dropdown({ name, href, links, active }: { name: string; href: string; links: MenuLink[]; active: boolean }) {
    const [open, setOpen] = useState(false);
    return (
        <div
            className="relative"
            onClick={() => setOpen(false)}
            onMouseEnter={() => setOpen(true)}
            onMouseLeave={() => setOpen(false)}
            onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}
        >
            <Link
                href={href}
                onFocus={() => setOpen(true)}
                className={cn(
                    "flex items-center gap-1 text-sm font-bold uppercase tracking-wider whitespace-nowrap transition-colors h-full py-2",
                    active ? "text-brand-cyan" : "text-ink/70 hover:text-brand-cyan"
                )}
            >
                {name}
                <ChevronDown className={cn("w-4 h-4 transition-transform duration-300", open ? "rotate-180" : "")} />
            </Link>
            <div className={cn(
                "absolute top-full left-1/2 -translate-x-1/2 pt-4 w-72 transition-all duration-300 ease-out",
                open ? "opacity-100 translate-y-0 pointer-events-auto" : "invisible opacity-0 -translate-y-2 pointer-events-none"
            )}>
                <div className="bg-page/95 backdrop-blur-xl border border-ink/10 rounded-2xl p-4 shadow-2xl flex flex-col gap-2">
                    {links.map((link) => (
                        <Link key={link.name} href={link.href} className="flex items-center gap-4 p-3 rounded-xl hover:bg-ink/5 transition-colors group/item">
                            <span className="w-10 h-10 rounded-lg bg-ink/5 flex items-center justify-center group-hover/item:bg-[#0158e6]/20 group-hover/item:text-brand-cyan transition-colors"><link.icon size={20} /></span>
                            {/* Product names keep their own capitals */}
                            <span className={cn("text-sm font-bold text-ink tracking-wider", name === "Resources" && "uppercase")}>{link.name}</span>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isMobileResourcesOpen, setIsMobileResourcesOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        // Links such as /our-services#content-syndication must land on their section
        const target = window.location.hash ? document.getElementById(window.location.hash.slice(1)) : null;
        if (target) target.scrollIntoView({ behavior: "instant" }); // a smooth scroll is cancelled while the page loads
        else window.scrollTo(0, 0);
        setIsMobileMenuOpen(false);
    }, [pathname]);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Services", href: "/our-services" },
        { name: "Solutions", href: "/solutions" },
        { name: "Technology", href: "/technology" },
        { name: "How We Work", href: "/how-we-work" },
    ];
    const aboutLink = { name: "About", href: "/about" };

    // Case Studies stays out of the menu until at least two examples are client-approved.
    const resourceLinks = [
        { name: "Blog", href: "/blogs", icon: Newspaper },
        { name: "Case Studies", href: "/case-study", icon: FileText },
        { name: "White Papers", href: "/white-papers", icon: BookOpen },
    ];
    const productLinks: MenuLink[] = [
        { name: "ConvrsAI", href: "/convrs-ai", icon: PhoneCall },
        { name: "IntentPulse", href: "/intentpulse", icon: Eye },
    ];
    const resourcesActive = pathname.startsWith("/resources") || resourceLinks.some((link) => pathname.startsWith(link.href));

    return (
        <nav className={cn(
            "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
            isScrolled ? "bg-page/80 backdrop-blur-md border-ink/10 py-4" : "bg-transparent border-transparent py-6"
        )}>
            <Container>
                <div className="flex items-center justify-between">
                    <Link
                        href="/"
                        className="flex items-center group shrink-0 mr-6"
                        onClick={(e) => {
                            setIsMobileMenuOpen(false);
                            if (pathname === "/") {
                                window.scrollTo({ top: 0, behavior: "smooth" });
                            }
                        }}
                    >
                        <img
                            src="/logo.png"
                            alt="Market Wavegen Logo"
                            className="h-10 md:h-12 w-auto object-contain"
                        />
                    </Link>
                    {/* Desktop Nav */}
                    <div className="hidden xl:flex items-center gap-4 min-[1400px]:gap-6 2xl:gap-8">
                        {navLinks.map((link) => link.href === "/technology" ? (
                            <Dropdown key={link.name} name={link.name} href={link.href} links={productLinks} active={pathname === link.href || productLinks.some((p) => pathname === p.href)} />
                        ) : (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={cn(
                                    "text-sm font-bold uppercase tracking-wider whitespace-nowrap transition-colors",
                                    pathname === link.href ? "text-brand-cyan" : "text-ink/70 hover:text-brand-cyan"
                                )}
                            >
                                {link.name}
                            </Link>
                        ))}

                        <Dropdown name="Resources" href="/resources" links={resourceLinks} active={resourcesActive} />

                        <Link
                            href={aboutLink.href}
                            className={cn(
                                "text-sm font-bold uppercase tracking-wider whitespace-nowrap transition-colors",
                                pathname === aboutLink.href ? "text-brand-cyan" : "text-ink/70 hover:text-brand-cyan"
                            )}
                        >
                            {aboutLink.name}
                        </Link>

                        <ThemeToggle />

                        <Link href="/contact-us">
                            <Button className="bg-[#0158e6] hover:bg-[#0046b8] text-white rounded-full px-6 h-12 font-bold uppercase tracking-wider whitespace-nowrap shadow-[0_0_30px_-10px_rgba(1,88,230,0.5)]">
                                Discuss Your Campaign
                            </Button>
                        </Link>
                    </div>

                    {/* Mobile Toggle */}
                    <div className="xl:hidden flex items-center gap-3">
                        <ThemeToggle />
                        <button
                            className="text-ink"
                            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        >
                            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </Container>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="absolute top-full left-0 right-0 bg-page border-b border-ink/10 p-6 xl:hidden max-h-[80vh] overflow-y-auto">
                    <div className="flex flex-col gap-6">
                        {navLinks.map((link) => (
                            <Fragment key={link.name}>
                            <Link
                                href={link.href}
                                className={cn(
                                    "text-xl font-bold uppercase transition-colors",
                                    pathname === link.href ? "text-brand-cyan" : "text-ink"
                                )}
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {link.name}
                            </Link>
                            {link.href === "/technology" && (
                                <div className="flex flex-col gap-4 pl-4 -mt-2 border-l border-ink/10">
                                    {productLinks.map((p) => (
                                        <Link key={p.name} href={p.href} onClick={() => setIsMobileMenuOpen(false)} className={cn("flex items-center gap-3 text-lg font-bold transition-colors", pathname === p.href ? "text-brand-cyan" : "text-ink/70")}>
                                            <p.icon size={20} className="text-brand-cyan" />{p.name}
                                        </Link>
                                    ))}
                                </div>
                            )}
                            </Fragment>
                        ))}

                        {/* Mobile Resources Accordion */}
                        <div className="flex flex-col gap-4">
                            <button
                                onClick={() => setIsMobileResourcesOpen(!isMobileResourcesOpen)}
                                className="flex items-center justify-between text-xl font-bold uppercase text-ink"
                            >
                                Resources
                                <ChevronDown className={cn("transition-transform duration-300", isMobileResourcesOpen ? "rotate-180" : "")} />
                            </button>

                            {isMobileResourcesOpen && (
                                <div className="flex flex-col gap-4 pl-4 border-l border-ink/10">
                                    {resourceLinks.map((link) => (
                                        <Link
                                            key={link.name}
                                            href={link.href}
                                            className={cn(
                                                "flex items-center gap-3 text-lg font-bold uppercase transition-colors",
                                                pathname.startsWith(link.href) ? "text-brand-cyan" : "text-ink/70"
                                            )}
                                            onClick={() => setIsMobileMenuOpen(false)}
                                        >
                                            <link.icon size={20} className={cn(
                                                pathname.startsWith(link.href) ? "text-brand-cyan" : "text-brand-cyan/70"
                                            )} />
                                            {link.name}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>

                        <Link
                            href={aboutLink.href}
                            className={cn("text-xl font-bold uppercase transition-colors", pathname === aboutLink.href ? "text-brand-cyan" : "text-ink")}
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            {aboutLink.name}
                        </Link>

                        <Link href="/contact-us" onClick={() => setIsMobileMenuOpen(false)}>
                            <Button className="w-full bg-[#0158e6] text-white rounded-full h-14 font-bold uppercase mt-2">
                                Discuss Your Campaign
                            </Button>
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    );
}
