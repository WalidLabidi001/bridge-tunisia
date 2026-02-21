"use client";

import Link from "next/link";
import Image from "next/image";
import { CheckCircle, Factory, ShieldCheck, Zap, Truck } from 'lucide-react';
import { Button } from "@/components/ui/Button";
import { useTranslation } from "@/lib/i18n";
import { useRevealUp, useRevealStagger, useRevealScale } from "@/hooks/useScrollReveal";

export default function Industries() {
    const { t } = useTranslation();
    const hero = useRevealUp();
    const grid = useRevealStagger();
    const cta = useRevealScale();

    const industries = [
        { icon: <Zap className="w-8 h-8" />, color: '#1B6AB3', bg: '#E8F1FA', titleKey: 'industries.fintech.title', descKey: 'industries.fintech.desc', f1: 'industries.fintech.f1', f2: 'industries.fintech.f2' },
        { icon: <Factory className="w-8 h-8" />, color: '#10B981', bg: '#ecfdf5', titleKey: 'industries.telecom.title', descKey: 'industries.telecom.desc', f1: 'industries.telecom.f1', f2: 'industries.telecom.f2' },
        { icon: <ShieldCheck className="w-8 h-8" />, color: '#E8841A', bg: '#FDF0E2', titleKey: 'industries.insurance.title', descKey: 'industries.insurance.desc', f1: 'industries.insurance.f1', f2: 'industries.insurance.f2' },
        { icon: <Truck className="w-8 h-8" />, color: '#8b5cf6', bg: '#f5f3ff', titleKey: 'industries.logistics.title', descKey: 'industries.logistics.desc', f1: 'industries.logistics.f1', f2: 'industries.logistics.f2' },
    ];

    return (
        <div className="bg-white min-h-screen">
            {/* ═══════ HERO ═══════ */}
            <section className="relative w-full min-h-[50vh] flex items-center overflow-hidden bg-[#0c1f36]">
                <div className="absolute inset-0 z-0"><Image src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" alt="Industries" fill className="object-cover opacity-[0.1]" priority /></div>
                <div className="absolute inset-0 z-[1]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(27,106,179,0.06) 1px, transparent 0)', backgroundSize: '48px 48px' }}></div>
                <div ref={hero.ref} className={`container relative z-10 px-6 mx-auto pt-32 pb-20 ${hero.className}`}>
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/[0.04] text-[#4A9FE5] rounded-full text-sm font-semibold mb-8 border border-[#1B6AB3]/20">
                        <Factory className="w-4 h-4" /> {t('industries.badge')}
                    </div>
                    <h1 className="text-4xl md:text-6xl font-black text-white leading-[1.08] tracking-tight whitespace-pre-line">{t('industries.hero.title')}</h1>
                </div>
            </section>

            {/* ═══════ GRID ═══════ */}
            <section className="py-24 md:py-32 bg-[#f8fafb]">
                <div className="container mx-auto px-6 max-w-6xl">
                    <div ref={grid.ref} className={`grid md:grid-cols-2 gap-10 ${grid.className}`}>
                        {industries.map(ind => (
                            <div key={ind.titleKey} className="flex gap-6 group bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100/60">
                                <div className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 transition-colors duration-300 group-hover:text-white" style={{ backgroundColor: ind.bg, color: ind.color }}>
                                    <div className="group-hover:hidden">{ind.icon}</div>
                                    <div className="hidden group-hover:block">{ind.icon}</div>
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold text-gray-900 mb-3">{t(ind.titleKey)}</h3>
                                    <p className="text-gray-500 mb-4 leading-relaxed">{t(ind.descKey)}</p>
                                    <ul className="space-y-2 text-sm text-gray-500">
                                        <li className="flex gap-2"><CheckCircle className="w-4 h-4" style={{ color: ind.color }} /> {t(ind.f1)}</li>
                                        <li className="flex gap-2"><CheckCircle className="w-4 h-4" style={{ color: ind.color }} /> {t(ind.f2)}</li>
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════ CTA ═══════ */}
            <section className="py-24 bg-white text-center">
                <div ref={cta.ref} className={`container mx-auto px-6 max-w-2xl ${cta.className}`}>
                    <h2 className="text-3xl font-black text-gray-900 mb-6 tracking-tight">{t('industries.cta.title')}</h2>
                    <p className="text-gray-500 mb-8 text-lg">{t('industries.cta.subtitle')}</p>
                    <Link href="/contact"><Button size="xl" className="bg-[#1B6AB3] hover:bg-[#145A96] text-white rounded-2xl shadow-xl shadow-[#1B6AB3]/20">{t('industries.cta.btn')}</Button></Link>
                </div>
            </section>
        </div>
    );
}
