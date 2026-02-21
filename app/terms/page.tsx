"use client";

import Link from "next/link";
import { FileText } from 'lucide-react';
import { useTranslation } from "@/lib/i18n";
import { useRevealUp, useRevealStagger } from "@/hooks/useScrollReveal";

export default function Terms() {
    const { t } = useTranslation();
    const hero = useRevealUp();
    const content = useRevealStagger();

    const sections = [
        { title: 'terms.s1.title', desc: 'terms.s1.desc' },
        { title: 'terms.s2.title', desc: 'terms.s2.desc' },
        { title: 'terms.s3.title', desc: 'terms.s3.desc' },
        { title: 'terms.s4.title', desc: 'terms.s4.desc' },
        { title: 'terms.s5.title', desc: 'terms.s5.desc' },
        { title: 'terms.s6.title', desc: 'terms.s6.desc' },
    ];

    return (
        <div className="bg-white min-h-screen">
            {/* HERO */}
            <section className="relative w-full flex items-center bg-[#0c1f36] overflow-hidden">
                <div className="absolute inset-0 z-[1]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(27,106,179,0.06) 1px, transparent 0)', backgroundSize: '48px 48px' }}></div>
                <div ref={hero.ref} className={`container relative z-10 px-6 mx-auto pt-32 pb-16 ${hero.className}`}>
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/[0.04] text-[#E8841A] rounded-full text-sm font-semibold mb-8 border border-[#E8841A]/20 backdrop-blur-sm">
                        <FileText className="w-4 h-4" /> {t('footer.legal')}
                    </div>
                    <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight">{t('terms.title')}</h1>
                    <p className="text-gray-400 mt-4">{t('terms.lastUpdate')}: 20 février 2026</p>
                </div>
            </section>

            {/* CONTENT */}
            <section className="py-16 md:py-24">
                <div className="container mx-auto px-6 max-w-4xl">
                    <p className="text-lg text-gray-600 leading-relaxed mb-12 border-l-4 border-[#E8841A] pl-6">
                        {t('terms.intro')}
                    </p>
                    <div ref={content.ref} className={`space-y-10 ${content.className}`}>
                        {sections.map((s) => (
                            <div key={s.title}>
                                <h2 className="text-xl font-bold text-gray-900 mb-3">{t(s.title)}</h2>
                                <p className="text-gray-600 leading-relaxed">{t(s.desc)}</p>
                            </div>
                        ))}
                    </div>
                    <div className="mt-16 pt-8 border-t border-gray-100 text-center">
                        <Link href="/contact" className="text-[#1B6AB3] font-bold hover:underline">
                            {t('footer.contact')} →
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
