"use client";

import Image from "next/image";
import { Globe, Heart, Shield, Users, Award, MapPin } from 'lucide-react';
import { useTranslation } from "@/lib/i18n";
import { useRevealUp, useRevealLeft, useRevealRight, useRevealStagger } from "@/hooks/useScrollReveal";

export default function About() {
    const { t } = useTranslation();
    const hero = useRevealUp();
    const valHeader = useRevealUp();
    const valCards = useRevealStagger();
    const presLeft = useRevealLeft();
    const presRight = useRevealRight(150);
    const foundersHeader = useRevealUp();
    const foundersCards = useRevealStagger();

    return (
        <div className="bg-white min-h-screen">
            {/* ═══════ HERO ═══════ */}
            <section className="relative w-full min-h-[60vh] flex items-center overflow-hidden bg-[#0c1f36]">
                <div className="absolute inset-0 z-0">
                    <Image src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2084&auto=format&fit=crop" alt="Team" fill className="object-cover opacity-[0.1]" priority />
                </div>
                <div className="absolute inset-0 z-[1]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(27,106,179,0.06) 1px, transparent 0)', backgroundSize: '48px 48px' }}></div>
                <div className="absolute top-1/3 -left-40 w-[500px] h-[500px] bg-[#1B6AB3]/10 rounded-full blur-[100px]"></div>

                <div ref={hero.ref} className={`container relative z-10 px-6 mx-auto pt-32 pb-20 ${hero.className}`}>
                    <div className="max-w-3xl">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/[0.04] text-[#4A9FE5] rounded-full text-sm font-semibold mb-8 border border-[#1B6AB3]/20">
                            <Globe className="w-4 h-4" /> {t('about.badge')}
                        </div>
                        <h1 className="text-4xl md:text-6xl font-black text-white mb-8 leading-[1.08] tracking-tight whitespace-pre-line">{t('about.hero.title')}</h1>
                        <p className="text-lg md:text-xl text-gray-300/70 max-w-2xl leading-relaxed">{t('about.hero.subtitle')}</p>
                    </div>
                </div>
            </section>

            {/* ═══════ VALUES ═══════ */}
            <section className="py-24 md:py-32 bg-[#f8fafb]">
                <div className="container mx-auto px-6 max-w-6xl">
                    <div ref={valHeader.ref} className={`text-center mb-20 ${valHeader.className}`}>
                        <p className="text-sm font-bold text-[#1B6AB3] uppercase tracking-[0.2em] mb-4">{t('about.purpose.label')}</p>
                        <h2 className="text-3xl md:text-5xl font-black text-gray-900 tracking-tight">{t('about.purpose.title')}</h2>
                    </div>
                    <div ref={valCards.ref} className={`grid md:grid-cols-2 lg:grid-cols-4 gap-8 ${valCards.className}`}>
                        {[
                            { icon: <Users className="w-6 h-6" />, color: '#1B6AB3', bg: '#E8F1FA', titleKey: 'about.val1.title', descKey: 'about.val1.desc' },
                            { icon: <Shield className="w-6 h-6" />, color: '#10B981', bg: '#ecfdf5', titleKey: 'about.val2.title', descKey: 'about.val2.desc' },
                            { icon: <Award className="w-6 h-6" />, color: '#E8841A', bg: '#FDF0E2', titleKey: 'about.val3.title', descKey: 'about.val3.desc' },
                            { icon: <Heart className="w-6 h-6" />, color: '#ef4444', bg: '#fef2f2', titleKey: 'about.val4.title', descKey: 'about.val4.desc' },
                        ].map((v) => (
                            <div key={v.titleKey} className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100/60 group text-center">
                                <div className="w-14 h-14 rounded-2xl mx-auto flex items-center justify-center mb-6 transition-colors duration-300" style={{ backgroundColor: v.bg, color: v.color }}>
                                    {v.icon}
                                </div>
                                <h3 className="font-bold text-gray-900 mb-3 text-lg">{t(v.titleKey)}</h3>
                                <p className="text-sm text-gray-500 leading-relaxed">{t(v.descKey)}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════ PRESENCE ═══════ */}
            <section className="py-24 md:py-32 bg-white">
                <div className="container mx-auto px-6 max-w-6xl grid md:grid-cols-2 gap-16 items-center">
                    <div ref={presLeft.ref} className={presLeft.className}>
                        <p className="text-sm font-bold text-[#1B6AB3] uppercase tracking-[0.2em] mb-4">{t('about.presence.label')}</p>
                        <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-6 tracking-tight">{t('about.presence.title')}</h2>
                        <p className="text-gray-500 mb-10 text-lg leading-relaxed">{t('about.presence.desc')}</p>
                        <div className="space-y-6">
                            {[
                                { city: 'Sfax, Tunisie', desc: t('about.tunis'), sub: 'Route Soukra km 4' },
                                { city: 'Kinshasa, RDC', desc: t('about.kinshasa'), sub: 'Anciennes Galeries Présidentielles, Local 1M3' },
                            ].map((loc) => (
                                <div key={loc.city} className="flex items-start gap-4 group">
                                    <div className="w-12 h-12 bg-[#E8F1FA] rounded-2xl flex items-center justify-center text-[#1B6AB3] flex-shrink-0 group-hover:bg-[#1B6AB3] group-hover:text-white transition-colors duration-300">
                                        <MapPin className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-900">{loc.city}</h3>
                                        <p className="text-sm text-gray-500">{loc.desc}<br />{loc.sub}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div ref={presRight.ref} className={`relative h-[400px] bg-gray-100 rounded-3xl overflow-hidden shadow-inner ${presRight.className}`}>
                        <Image src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop" alt="Map" fill className="object-cover opacity-50 grayscale" />
                        <div className="absolute top-1/4 left-1/2 w-4 h-4 bg-[#1B6AB3] rounded-full animate-ping"></div>
                        <div className="absolute top-1/4 left-1/2 w-4 h-4 bg-[#1B6AB3] rounded-full border-2 border-white"></div>
                        <div className="absolute top-1/2 left-1/2 translate-y-12 translate-x-4 w-4 h-4 bg-[#E8841A] rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
                        <div className="absolute top-1/2 left-1/2 translate-y-12 translate-x-4 w-4 h-4 bg-[#E8841A] rounded-full border-2 border-white"></div>
                    </div>
                </div>
            </section>

            {/* ═══════ FOUNDERS ═══════ */}
            <section className="py-24 md:py-32 bg-[#f8fafb]">
                <div className="container mx-auto px-6 max-w-4xl">
                    <div ref={foundersHeader.ref} className={`text-center mb-16 ${foundersHeader.className}`}>
                        <h2 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight">{t('about.founders.title')}</h2>
                    </div>
                    <div ref={foundersCards.ref} className={`flex flex-col md:flex-row justify-center gap-16 text-center ${foundersCards.className}`}>
                        {[
                            { name: 'Laurent Atua', img: '/team/laurent-atua.jpg' },
                            { name: 'Walid Labidi', img: '/team/walid-labidi.jpg' },
                        ].map((f) => (
                            <div key={f.name} className="group">
                                <div className="relative w-52 h-52 mx-auto rounded-full overflow-hidden mb-6 border-4 border-white shadow-xl group-hover:border-[#1B6AB3] transition-colors duration-300">
                                    <Image src={f.img} alt={f.name} fill className="object-cover" />
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900">{f.name}</h3>
                                <p className="text-gray-500 font-medium text-lg mt-2">{t('about.founder.role')}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
