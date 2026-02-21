"use client";

import Link from "next/link";
import { Shield } from 'lucide-react';
import { useTranslation } from "@/lib/i18n";
import { useRevealUp, useRevealStagger } from "@/hooks/useScrollReveal";

export default function Privacy() {
    const { t } = useTranslation();
    const hero = useRevealUp();
    const content = useRevealStagger();

    const sections = [
        { title: 'privacy.s1.title', desc: 'privacy.s1.desc' },
        { title: 'privacy.s2.title', desc: 'privacy.s2.desc' },
        { title: 'privacy.s3.title', desc: 'privacy.s3.desc' },
        { title: 'privacy.s4.title', desc: 'privacy.s4.desc' },
        { title: 'privacy.s5.title', desc: 'privacy.s5.desc' },
        { title: 'privacy.s6.title', desc: 'privacy.s6.desc' },
        { title: 'privacy.s7.title', desc: 'privacy.s7.desc' },
    ];

    return (
        <div className="bg-white min-h-screen">
            {/* HERO */}
            <section className="relative w-full flex items-center bg-[#0c1f36] overflow-hidden">
                <div className="absolute inset-0 z-[1]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(27,106,179,0.06) 1px, transparent 0)', backgroundSize: '48px 48px' }}></div>
                <div ref={hero.ref} className={`container relative z-10 px-6 mx-auto pt-32 pb-16 ${hero.className}`}>
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/[0.04] text-[#4A9FE5] rounded-full text-sm font-semibold mb-8 border border-[#1B6AB3]/20 backdrop-blur-sm">
                        <Shield className="w-4 h-4" /> RGPD
                    </div>
                    <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight">{t('privacy.title')}</h1>
                    <p className="text-gray-400 mt-4">{t('privacy.lastUpdate')}: 20 février 2026</p>
                </div>
            </section>

            {/* CONTENT */}
            <section className="py-16 md:py-24">
                <div className="container mx-auto px-6 max-w-4xl">
                    <p className="text-lg text-gray-600 leading-relaxed mb-12 border-l-4 border-[#1B6AB3] pl-6">
                        {t('privacy.intro')}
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
