"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ChevronDown } from "lucide-react";
import { useTranslation, Locale } from "@/lib/i18n";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const { t, locale, setLocale } = useTranslation();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const navLinks = [
        {
            name: t('nav.services'), href: "/services",
            dropdown: [
                { name: t('nav.staffAug'), href: "/services/staff-augmentation" },
                { name: t('nav.outsourcing'), href: "/services/outsourcing" },
                { name: t('nav.consulting'), href: "/services/consulting" },
                { name: t('nav.training'), href: "/services/training" },
            ],
        },
        { name: t('nav.industries'), href: "/industries" },
        { name: t('nav.caseStudies'), href: "/case-studies" },
        { name: t('nav.company'), href: "/about" },
        { name: t('nav.careers'), href: "/careers" },
        { name: t('nav.blog'), href: "/blog" },
    ];

    const LangSwitch = ({ className = '' }: { className?: string }) => (
        <div className={`flex items-center bg-gray-100 rounded-xl p-0.5 ${className}`}>
            {(['fr', 'en'] as Locale[]).map((l) => (
                <button
                    key={l}
                    onClick={() => setLocale(l)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-all duration-200 ${locale === l
                        ? 'bg-white text-[#1B6AB3] shadow-sm'
                        : 'text-gray-400 hover:text-gray-600'
                        }`}
                >
                    {l}
                </button>
            ))}
        </div>
    );

    return (
        <nav className={`fixed top-0 z-50 w-full transition-all duration-300 ${scrolled
            ? "bg-white/95 backdrop-blur-xl shadow-lg shadow-black/[0.03] py-2"
            : "bg-white py-3"
            }`}>
            <div className="container mx-auto px-6 flex items-center justify-between">
                {/* ── Logo ── */}
                <Link href="/" className="flex items-center gap-2.5 group flex-shrink-0">
                    <div className="relative w-10 h-10 overflow-hidden">
                        <Image src="/logo.png" alt="TunCoTalents" fill className="object-contain" priority />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-lg font-extrabold tracking-tight leading-none">
                            <span className="text-[#1B6AB3]">TunCo</span><span className="text-[#E8841A]">Talents</span>
                        </span>
                        <span className="text-[9px] text-gray-400 font-medium tracking-wide hidden sm:block">{t('nav.tagline')}</span>
                    </div>
                </Link>

                {/* ── Desktop Nav ── */}
                <div className="hidden lg:flex items-center gap-0.5">
                    {navLinks.map((link) =>
                        link.dropdown ? (
                            <div key={link.name} className="relative"
                                onMouseEnter={() => setDropdownOpen(true)}
                                onMouseLeave={() => setDropdownOpen(false)}
                            >
                                <button className="flex items-center gap-1 px-3.5 py-2 text-sm font-semibold text-gray-600 hover:text-[#1B6AB3] rounded-xl hover:bg-[#E8F1FA] transition-all duration-200">
                                    {link.name} <ChevronDown className="w-3.5 h-3.5" />
                                </button>
                                {dropdownOpen && (
                                    <div className="absolute top-full left-0 mt-1 w-60 bg-white rounded-2xl shadow-xl shadow-black/[0.08] border border-gray-100/80 py-2 z-50 animate-fade-in-up" style={{ animationDuration: '0.2s' }}>
                                        {link.dropdown.map((sub) => (
                                            <Link key={sub.name} href={sub.href} className="block px-5 py-3 text-sm text-gray-600 hover:text-[#1B6AB3] hover:bg-[#E8F1FA] transition-all duration-200 font-medium">
                                                {sub.name}
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ) : (
                            <Link key={link.name} href={link.href} className="px-3.5 py-2 text-sm font-semibold text-gray-600 hover:text-[#1B6AB3] rounded-xl hover:bg-[#E8F1FA] transition-all duration-200">
                                {link.name}
                            </Link>
                        )
                    )}
                </div>

                {/* ── Desktop Right ── */}
                <div className="hidden lg:flex items-center gap-3">
                    <LangSwitch />
                    <Link href="/contact">
                        <button className="px-5 py-2.5 bg-[#1B6AB3] text-white text-sm font-bold rounded-xl hover:bg-[#145A96] transition-colors duration-200 shadow-sm shadow-[#1B6AB3]/20">
                            {t('nav.contact')}
                        </button>
                    </Link>
                </div>

                {/* ── Mobile Right ── */}
                <div className="flex lg:hidden items-center gap-2">
                    <LangSwitch />
                    <button onClick={() => setMobileOpen(!mobileOpen)} className="text-gray-600 p-2 rounded-xl hover:bg-gray-100 transition-colors">
                        {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* ── Mobile Menu ── */}
            {mobileOpen && (
                <div className="lg:hidden border-t border-gray-100 bg-white/98 backdrop-blur-xl">
                    <div className="container mx-auto px-6 py-4 space-y-1">
                        {navLinks.map((link) => (
                            <div key={link.name}>
                                <Link href={link.href} onClick={() => setMobileOpen(false)} className="block px-4 py-3 text-base font-semibold text-gray-700 hover:text-[#1B6AB3] hover:bg-[#E8F1FA] rounded-xl transition-all">
                                    {link.name}
                                </Link>
                                {link.dropdown?.map((sub) => (
                                    <Link key={sub.name} href={sub.href} onClick={() => setMobileOpen(false)} className="block px-8 py-2.5 text-sm text-gray-500 hover:text-[#1B6AB3] transition-colors">
                                        {sub.name}
                                    </Link>
                                ))}
                            </div>
                        ))}
                        <div className="pt-4">
                            <Link href="/contact" onClick={() => setMobileOpen(false)}>
                                <button className="w-full px-5 py-3 bg-[#1B6AB3] text-white text-sm font-bold rounded-xl hover:bg-[#145A96] transition-colors">
                                    {t('nav.contact')}
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
}
