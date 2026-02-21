"use client";

import Link from "next/link";
import Image from "next/image";
import { LayoutGrid, Server, ShieldCheck, Zap, ArrowRight } from 'lucide-react';
import { Button } from "@/components/ui/Button";
import { useTranslation } from "@/lib/i18n";
import { useRevealUp, useRevealLeft, useRevealRight, useRevealStagger, useRevealScale } from "@/hooks/useScrollReveal";

export default function Outsourcing() {
    const { t } = useTranslation();
    const hero = useRevealUp();
    const methHeader = useRevealUp();
    const methCards = useRevealStagger();
    const caseImg = useRevealLeft();
    const caseContent = useRevealRight(150);
    const cta = useRevealScale();

    return (
        <div className="bg-white min-h-screen">

            {/* ═══════ HERO ═══════ */}
            <section className="relative w-full min-h-[65vh] flex items-center bg-[#0c1f36] overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?q=80&w=2069&auto=format&fit=crop" alt="Outsourcing" fill className="object-cover opacity-[0.08]" priority />
                </div>
                <div className="absolute inset-0 z-[1]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(27,106,179,0.06) 1px, transparent 0)', backgroundSize: '48px 48px' }}></div>
                <div className="absolute top-20 -left-40 w-[600px] h-[600px] bg-[#E8841A]/10 rounded-full blur-[100px]"></div>
                <div className="absolute bottom-0 -right-40 w-[500px] h-[500px] bg-[#1B6AB3]/10 rounded-full blur-[100px]"></div>

                <div ref={hero.ref} className={`container relative z-10 px-6 mx-auto pt-32 pb-20 ${hero.className}`}>
                    <div className="max-w-3xl">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/[0.04] text-[#E8841A] rounded-full text-sm font-semibold mb-8 border border-[#E8841A]/20 backdrop-blur-sm">
                            <LayoutGrid className="w-4 h-4" /> {t('services.delivery.badge')}
                        </div>
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-8 leading-[1.08] tracking-tight">
                            {t('outsourcing.hero.title1')} <br />
                            <span className="text-[#E8841A]">{t('outsourcing.hero.title2')}</span>
                        </h1>
                        <p className="text-lg md:text-xl text-gray-300/80 mb-10 max-w-2xl leading-relaxed">
                            {t('outsourcing.hero.subtitle')}
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link href="/contact">
                                <Button size="xl" className="rounded-2xl shadow-xl shadow-[#E8841A]/20 w-full sm:w-auto bg-[#E8841A] hover:bg-[#CC7015] text-white border-none font-bold">
                                    {t('outsourcing.hero.cta')} <ArrowRight className="ml-2 w-5 h-5" />
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════ METHODOLOGY ═══════ */}
            <section className="py-24 md:py-32 bg-[#f8fafb]">
                <div className="container mx-auto px-6 max-w-7xl">
                    <div ref={methHeader.ref} className={`text-center mb-20 max-w-3xl mx-auto ${methHeader.className}`}>
                        <p className="text-sm font-bold text-[#1B6AB3] uppercase tracking-[0.2em] mb-4">{t('outsourcing.method.label')}</p>
                        <h2 className="text-3xl md:text-5xl font-black text-gray-900 tracking-tight mb-6">{t('outsourcing.method.title')}</h2>
                        <p className="text-xl text-gray-500">{t('outsourcing.method.subtitle')}</p>
                    </div>

                    <div ref={methCards.ref} className={`grid md:grid-cols-3 gap-8 ${methCards.className}`}>
                        {[
                            { icon: <Zap className="w-7 h-7" />, color: '#E8841A', bg: '#FDF0E2', titleKey: 'outsourcing.agile.title', descKey: 'outsourcing.agile.desc' },
                            { icon: <ShieldCheck className="w-7 h-7" />, color: '#10B981', bg: '#ecfdf5', titleKey: 'outsourcing.qa.title', descKey: 'outsourcing.qa.desc' },
                            { icon: <Server className="w-7 h-7" />, color: '#1B6AB3', bg: '#E8F1FA', titleKey: 'outsourcing.archi.title', descKey: 'outsourcing.archi.desc' },
                        ].map((item) => (
                            <div key={item.titleKey} className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100/60 group text-center">
                                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-6 transition-colors duration-300" style={{ backgroundColor: item.bg, color: item.color }}>
                                    {item.icon}
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">{t(item.titleKey)}</h3>
                                <p className="text-sm text-gray-500 leading-relaxed">{t(item.descKey)}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════ CASE STUDY ═══════ */}
            <section className="py-24 md:py-32 bg-white overflow-hidden">
                <div className="container mx-auto px-6 max-w-7xl">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div ref={caseImg.ref} className={`relative h-[500px] rounded-3xl overflow-hidden shadow-2xl ${caseImg.className}`}>
                            <Image src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop" alt="Dashboard project" fill className="object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0c1f36]/60 via-transparent to-transparent"></div>
                        </div>
                        <div ref={caseContent.ref} className={caseContent.className}>
                            <p className="text-sm font-bold text-[#E8841A] uppercase tracking-[0.2em] mb-4">{t('outsourcing.case.label')}</p>
                            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-6 tracking-tight">{t('outsourcing.case.title')}</h2>
                            <p className="text-lg text-gray-500 mb-8 leading-relaxed">
                                {t('outsourcing.case.desc')}
                            </p>
                            <div className="space-y-4 mb-8">
                                {[
                                    { label: t('outsourcing.case.industry'), value: 'Fintech' },
                                    { label: t('outsourcing.case.timeline'), value: t('outsourcing.case.timelineVal') },
                                    { label: t('outsourcing.case.teamSize'), value: t('outsourcing.case.teamSizeVal') },
                                ].map((row) => (
                                    <div key={row.label} className="flex justify-between border-b border-gray-100 pb-3">
                                        <span className="text-gray-500 font-medium">{row.label}</span>
                                        <span className="text-gray-900 font-bold">{row.value}</span>
                                    </div>
                                ))}
                            </div>
                            <Link href="/case-studies">
                                <Button variant="outline" className="rounded-2xl border-[#E8841A]/30 text-[#E8841A] hover:bg-[#FDF0E2] hover:border-[#E8841A]/50">
                                    {t('outsourcing.case.readMore')} <ArrowRight className="ml-2 w-4 h-4" />
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════ CTA ═══════ */}
            <section className="py-20 bg-[#0c1f36] text-white text-center relative overflow-hidden">
                <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(27,106,179,0.08) 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#E8841A]/8 rounded-full blur-[80px]"></div>
                <div ref={cta.ref} className={`container mx-auto px-6 max-w-4xl relative z-10 ${cta.className}`}>
                    <h2 className="text-3xl md:text-5xl font-black mb-6 tracking-tight">{t('outsourcing.cta.title')}</h2>
                    <p className="text-xl text-gray-300/70 mb-10">
                        {t('outsourcing.cta.subtitle')}
                    </p>
                    <Link href="/contact">
                        <Button size="xl" className="bg-[#E8841A] hover:bg-[#CC7015] text-white border-none shadow-xl rounded-2xl font-bold">
                            {t('outsourcing.cta.btn')} <ArrowRight className="ml-2 w-5 h-5" />
                        </Button>
                    </Link>
                </div>
            </section>
        </div>
    );
}
