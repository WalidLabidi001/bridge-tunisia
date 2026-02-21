"use client";

import Link from "next/link";
import Image from "next/image";
import { CheckCircle, Eye, Lightbulb, Map, Target, ArrowRight } from 'lucide-react';
import { Button } from "@/components/ui/Button";
import { useTranslation } from "@/lib/i18n";
import { useRevealUp, useRevealStagger, useRevealScale } from "@/hooks/useScrollReveal";

export default function Consulting() {
    const { t } = useTranslation();
    const hero = useRevealUp();
    const servicesHeader = useRevealUp();
    const servicesCards = useRevealStagger();
    const cta = useRevealScale();

    const services = [
        {
            icon: <Target className="w-7 h-7" />,
            color: '#1B6AB3',
            bg: '#E8F1FA',
            titleKey: 'consulting.strategy.title',
            descKey: 'consulting.strategy.desc',
            feats: ['consulting.strategy.f1', 'consulting.strategy.f2'],
        },
        {
            icon: <Map className="w-7 h-7" />,
            color: '#E8841A',
            bg: '#FDF0E2',
            titleKey: 'consulting.cloud.title',
            descKey: 'consulting.cloud.desc',
            feats: ['consulting.cloud.f1', 'consulting.cloud.f2'],
        },
        {
            icon: <Eye className="w-7 h-7" />,
            color: '#ef4444',
            bg: '#fef2f2',
            titleKey: 'consulting.security.title',
            descKey: 'consulting.security.desc',
            feats: ['consulting.security.f1', 'consulting.security.f2'],
        },
    ];

    return (
        <div className="bg-white min-h-screen">

            {/* ═══════ HERO ═══════ */}
            <section className="relative w-full min-h-[65vh] flex items-center bg-[#0c1f36] overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop" alt="Consulting" fill className="object-cover opacity-[0.08]" priority />
                </div>
                <div className="absolute inset-0 z-[1]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(27,106,179,0.06) 1px, transparent 0)', backgroundSize: '48px 48px' }}></div>
                <div className="absolute top-1/3 -left-40 w-[500px] h-[500px] bg-[#1B6AB3]/10 rounded-full blur-[100px]"></div>
                <div className="absolute bottom-0 -right-40 w-[500px] h-[500px] bg-[#E8841A]/8 rounded-full blur-[100px]"></div>

                <div ref={hero.ref} className={`container relative z-10 px-6 mx-auto pt-32 pb-20 ${hero.className}`}>
                    <div className="max-w-3xl">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/[0.04] text-[#4A9FE5] rounded-full text-sm font-semibold mb-8 border border-[#1B6AB3]/20 backdrop-blur-sm">
                            <Lightbulb className="w-4 h-4" /> {t('services.consulting.badge')}
                        </div>
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-8 leading-[1.08] tracking-tight">
                            {t('consulting.hero.title1')} <br />
                            <span className="text-[#E8841A]">{t('consulting.hero.title2')}</span>
                        </h1>
                        <p className="text-lg md:text-xl text-gray-300/80 mb-10 max-w-2xl leading-relaxed">
                            {t('consulting.hero.subtitle')}
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link href="/contact">
                                <Button size="xl" className="rounded-2xl shadow-xl shadow-[#E8841A]/20 w-full sm:w-auto bg-[#E8841A] hover:bg-[#CC7015] text-white border-none font-bold">
                                    {t('consulting.hero.cta')} <ArrowRight className="ml-2 w-5 h-5" />
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════ SERVICES GRID ═══════ */}
            <section className="py-24 md:py-32 bg-[#f8fafb]">
                <div className="container mx-auto px-6 max-w-7xl">
                    <div ref={servicesHeader.ref} className={`text-center mb-20 max-w-3xl mx-auto ${servicesHeader.className}`}>
                        <p className="text-sm font-bold text-[#1B6AB3] uppercase tracking-[0.2em] mb-4">{t('consulting.services.label')}</p>
                        <h2 className="text-3xl md:text-5xl font-black text-gray-900 tracking-tight mb-6">{t('consulting.services.title')}</h2>
                        <p className="text-xl text-gray-500">{t('consulting.services.subtitle')}</p>
                    </div>

                    <div ref={servicesCards.ref} className={`grid md:grid-cols-3 gap-8 ${servicesCards.className}`}>
                        {services.map((s) => (
                            <div key={s.titleKey} className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100/60 group flex flex-col">
                                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-colors duration-300" style={{ backgroundColor: s.bg, color: s.color }}>
                                    {s.icon}
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">{t(s.titleKey)}</h3>
                                <p className="text-sm text-gray-500 leading-relaxed mb-5">{t(s.descKey)}</p>
                                <ul className="space-y-2 text-sm mt-auto">
                                    {s.feats.map((f) => (
                                        <li key={f} className="flex gap-2 items-center text-gray-700 font-medium">
                                            <CheckCircle className="w-4 h-4 flex-shrink-0" style={{ color: s.color }} /> {t(f)}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════ CTA ═══════ */}
            <section className="py-20 bg-[#0c1f36] text-white text-center relative overflow-hidden">
                <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(27,106,179,0.08) 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#1B6AB3]/10 rounded-full blur-[80px]"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#E8841A]/8 rounded-full blur-[80px]"></div>
                <div ref={cta.ref} className={`container mx-auto px-6 max-w-4xl relative z-10 ${cta.className}`}>
                    <h2 className="text-3xl md:text-5xl font-black mb-6 tracking-tight">{t('consulting.cta.title')}</h2>
                    <p className="text-xl text-gray-300/70 mb-10">
                        {t('consulting.cta.subtitle')}
                    </p>
                    <Link href="/contact">
                        <Button size="xl" className="bg-[#E8841A] hover:bg-[#CC7015] text-white border-none shadow-xl rounded-2xl font-bold">
                            {t('consulting.cta.btn')} <ArrowRight className="ml-2 w-5 h-5" />
                        </Button>
                    </Link>
                </div>
            </section>
        </div>
    );
}
