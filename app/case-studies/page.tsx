"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BookOpen } from 'lucide-react';
import { Button } from "@/components/ui/Button";
import { useTranslation } from "@/lib/i18n";
import { useRevealUp, useRevealStagger, useRevealScale } from "@/hooks/useScrollReveal";

export default function CaseStudies() {
    const { t } = useTranslation();
    const hero = useRevealUp();
    const cards = useRevealStagger();
    const cta = useRevealScale();

    const cases = [
        { slug: 'mobile-wallet-drc', titleKey: 'cases.case1.title', descKey: 'cases.case1.desc', tag: 'Fintech', img: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1470&auto=format&fit=crop' },
        { slug: 'hr-management-platform', titleKey: 'cases.case2.title', descKey: 'cases.case2.desc', tag: 'SaaS / HR', img: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1470&auto=format&fit=crop' },
        { slug: 'b2b-marketplace', titleKey: 'cases.case3.title', descKey: 'cases.case3.desc', tag: 'E-commerce', img: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop' },
        { slug: 'iot-monitoring-system', titleKey: 'cases.case4.title', descKey: 'cases.case4.desc', tag: 'Industry 4.0', img: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop' },
    ];

    return (
        <div className="bg-white min-h-screen">
            {/* ═══════ HERO ═══════ */}
            <section className="relative w-full min-h-[50vh] flex items-center overflow-hidden bg-[#0c1f36]">
                <div className="absolute inset-0 z-0"><Image src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop" alt="Cases" fill className="object-cover opacity-[0.1]" priority /></div>
                <div className="absolute inset-0 z-[1]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(27,106,179,0.06) 1px, transparent 0)', backgroundSize: '48px 48px' }}></div>
                <div ref={hero.ref} className={`container relative z-10 px-6 mx-auto pt-32 pb-20 ${hero.className}`}>
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/[0.04] text-[#4A9FE5] rounded-full text-sm font-semibold mb-8 border border-[#1B6AB3]/20">
                        <BookOpen className="w-4 h-4" /> {t('cases.badge')}
                    </div>
                    <h1 className="text-4xl md:text-6xl font-black text-white leading-[1.08] tracking-tight whitespace-pre-line">{t('cases.hero.title')}</h1>
                </div>
            </section>

            {/* ═══════ CASES ═══════ */}
            <section className="py-24 md:py-32 bg-[#f8fafb]">
                <div className="container mx-auto px-6 max-w-6xl">
                    <div ref={cards.ref} className={`grid md:grid-cols-2 gap-10 ${cards.className}`}>
                        {cases.map(cs => (
                            <Link key={cs.titleKey} href={`/case-studies/${cs.slug}`} className="group cursor-pointer bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100/60">
                                <div className="relative h-56 w-full overflow-hidden">
                                    <Image src={cs.img} alt={t(cs.titleKey)} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-gray-900 uppercase tracking-wider shadow-sm">{cs.tag}</div>
                                </div>
                                <div className="p-8">
                                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#1B6AB3] transition-colors duration-300">{t(cs.titleKey)}</h3>
                                    <p className="text-gray-500 text-sm leading-relaxed mb-6">{t(cs.descKey)}</p>
                                    <div className="flex items-center text-[#1B6AB3] font-bold text-sm gap-2 group-hover:gap-3 transition-all">
                                        {t('cases.readMore')} <ArrowRight className="w-4 h-4" />
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════ CTA ═══════ */}
            <section className="py-24 bg-[#0c1f36] text-center text-white relative overflow-hidden">
                <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(27,106,179,0.08) 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
                <div ref={cta.ref} className={`container mx-auto px-6 max-w-2xl relative z-10 ${cta.className}`}>
                    <h2 className="text-3xl font-black mb-8 tracking-tight">{t('cases.cta.title')}</h2>
                    <Link href="/contact"><Button size="xl" className="bg-[#E8841A] hover:bg-[#CC7015] text-white border-none rounded-2xl shadow-xl font-bold">{t('cases.cta.btn')}</Button></Link>
                </div>
            </section>
        </div>
    );
}
