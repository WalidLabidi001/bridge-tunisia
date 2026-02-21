"use client";

import { use } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, CheckCircle } from 'lucide-react';
import { Button } from "@/components/ui/Button";
import { useTranslation } from "@/lib/i18n";
import { useRevealUp, useRevealLeft, useRevealRight, useRevealStagger, useRevealScale } from "@/hooks/useScrollReveal";

const casesData: Record<string, {
    titleKey: string;
    descKey: string;
    challengeKey: string;
    solutionKey: string;
    resultsKeys: string[];
    techKey: string;
    tag: string;
    img: string;
}> = {
    'mobile-wallet-drc': {
        titleKey: 'cases.case1.title',
        descKey: 'cases.case1.desc',
        challengeKey: 'case1.challenge',
        solutionKey: 'case1.solution',
        resultsKeys: ['case1.results.r1', 'case1.results.r2', 'case1.results.r3'],
        techKey: 'case1.tech',
        tag: 'Fintech',
        img: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1470&auto=format&fit=crop',
    },
    'hr-management-platform': {
        titleKey: 'cases.case2.title',
        descKey: 'cases.case2.desc',
        challengeKey: 'case2.challenge',
        solutionKey: 'case2.solution',
        resultsKeys: ['case2.results.r1', 'case2.results.r2', 'case2.results.r3'],
        techKey: 'case2.tech',
        tag: 'SaaS / HR',
        img: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1470&auto=format&fit=crop',
    },
    'b2b-marketplace': {
        titleKey: 'cases.case3.title',
        descKey: 'cases.case3.desc',
        challengeKey: 'case3.challenge',
        solutionKey: 'case3.solution',
        resultsKeys: ['case3.results.r1', 'case3.results.r2', 'case3.results.r3'],
        techKey: 'case3.tech',
        tag: 'E-commerce',
        img: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop',
    },
    'iot-monitoring-system': {
        titleKey: 'cases.case4.title',
        descKey: 'cases.case4.desc',
        challengeKey: 'case4.challenge',
        solutionKey: 'case4.solution',
        resultsKeys: ['case4.results.r1', 'case4.results.r2', 'case4.results.r3'],
        techKey: 'case4.tech',
        tag: 'Industry 4.0',
        img: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop',
    },
};

const slugs = Object.keys(casesData);

export default function CaseStudyDetail({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = use(params);
    const { t } = useTranslation();
    const hero = useRevealUp();
    const challenge = useRevealLeft();
    const solution = useRevealRight(150);
    const results = useRevealStagger();
    const cta = useRevealScale();

    const cs = casesData[slug];

    if (!cs) {
        return (
            <div className="min-h-screen bg-white flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-4xl font-black text-gray-900 mb-4">404</h1>
                    <p className="text-gray-500 mb-8">Étude de cas non trouvée</p>
                    <Link href="/case-studies"><Button className="bg-[#1B6AB3] text-white rounded-2xl">{t('caseDetail.back')}</Button></Link>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white min-h-screen">
            {/* HERO */}
            <section className="relative w-full min-h-[55vh] flex items-end bg-[#0c1f36] overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image src={cs.img} alt={t(cs.titleKey)} fill className="object-cover opacity-[0.15]" priority />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c1f36] via-[#0c1f36]/80 to-transparent z-[1]"></div>
                <div ref={hero.ref} className={`container relative z-10 px-6 mx-auto pt-32 pb-16 ${hero.className}`}>
                    <Link href="/case-studies" className="inline-flex items-center gap-2 text-[#4A9FE5] text-sm font-semibold mb-6 hover:text-white transition-colors">
                        <ArrowLeft className="w-4 h-4" /> {t('caseDetail.back')}
                    </Link>
                    <div className="bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-white uppercase tracking-wider inline-block mb-4">
                        {cs.tag}
                    </div>
                    <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1] max-w-4xl mb-6">
                        {t(cs.titleKey)}
                    </h1>
                    <p className="text-lg text-gray-300/80 max-w-2xl">{t(cs.descKey)}</p>
                </div>
            </section>

            {/* CHALLENGE & SOLUTION */}
            <section className="py-20 md:py-28">
                <div className="container mx-auto px-6 max-w-6xl">
                    <div className="grid md:grid-cols-2 gap-16">
                        <div ref={challenge.ref} className={challenge.className}>
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-red-50 text-red-600 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
                                {t('caseDetail.challenge')}
                            </div>
                            <p className="text-lg text-gray-700 leading-[1.8]">{t(cs.challengeKey)}</p>
                        </div>
                        <div ref={solution.ref} className={solution.className}>
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-green-50 text-green-600 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
                                {t('caseDetail.solution')}
                            </div>
                            <p className="text-lg text-gray-700 leading-[1.8]">{t(cs.solutionKey)}</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* RESULTS */}
            <section className="py-20 bg-[#0c1f36] text-white relative overflow-hidden">
                <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(27,106,179,0.08) 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#1B6AB3]/10 rounded-full blur-[80px]"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#E8841A]/8 rounded-full blur-[80px]"></div>
                <div className="container mx-auto px-6 max-w-5xl relative z-10">
                    <h2 className="text-sm font-bold text-[#4A9FE5] uppercase tracking-[0.2em] mb-8 text-center">{t('caseDetail.results')}</h2>
                    <div ref={results.ref} className={`grid md:grid-cols-3 gap-8 ${results.className}`}>
                        {cs.resultsKeys.map((rk) => (
                            <div key={rk} className="bg-white/[0.04] border border-white/10 rounded-3xl p-8 text-center backdrop-blur-sm">
                                <CheckCircle className="w-8 h-8 text-[#E8841A] mx-auto mb-4" />
                                <p className="text-2xl font-black">{t(rk)}</p>
                            </div>
                        ))}
                    </div>
                    <div className="mt-12 text-center">
                        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-[0.2em] mb-4">{t('caseDetail.techStack')}</h3>
                        <div className="flex flex-wrap gap-2 justify-center">
                            {t(cs.techKey).split(', ').map(tech => (
                                <span key={tech} className="px-4 py-2 bg-white/[0.06] border border-white/10 rounded-xl text-sm font-medium text-gray-300">
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20">
                <div ref={cta.ref} className={`container mx-auto px-6 max-w-4xl ${cta.className}`}>
                    <div className="bg-[#f8fafb] rounded-3xl p-12 md:p-16 text-center border border-gray-100">
                        <h2 className="text-3xl font-black text-gray-900 mb-4 tracking-tight">{t('caseDetail.nextProject')}</h2>
                        <p className="text-gray-500 mb-8 text-lg">{t('caseDetail.nextProjectDesc')}</p>
                        <Link href="/contact">
                            <Button size="xl" className="bg-[#E8841A] hover:bg-[#CC7015] text-white border-none shadow-xl rounded-2xl font-bold">
                                {t('caseDetail.contactBtn')} <ArrowRight className="ml-2 w-5 h-5" />
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
