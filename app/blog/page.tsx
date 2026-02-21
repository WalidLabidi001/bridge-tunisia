"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar, User } from 'lucide-react';
import { Button } from "@/components/ui/Button";
import { useTranslation } from "@/lib/i18n";
import { useRevealUp, useRevealStagger, useRevealScale } from "@/hooks/useScrollReveal";

export default function Blog() {
    const { t, locale } = useTranslation();
    const hero = useRevealUp();
    const cards = useRevealStagger();
    const newsletter = useRevealScale();

    const posts = [
        {
            id: 1,
            slug: 'tunisia-tech-hub',
            title: { fr: "Pourquoi la Tunisie est le prochain pôle tech pour l'Afrique francophone", en: "Why Tunisia is the Next Tech Hub for Francophone Africa" },
            category: { fr: "Analyse de marché", en: "Market Analysis" },
            date: { fr: "14 fév. 2026", en: "Feb 14, 2026" },
            author: "Walid Kaddour",
            excerpt: { fr: "Avec plus de 10 000 diplômés en ingénierie par an et une localisation stratégique, la Tunisie offre une proposition de valeur unique.", en: "With over 10,000 engineering graduates annually and a strategic location, Tunisia offers a unique value proposition." },
            image: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?q=80&w=1505&auto=format&fit=crop"
        },
        {
            id: 2,
            slug: 'remote-teams-management',
            title: { fr: "Travail distribué : gérer des équipes à travers les fuseaux horaires", en: "Remote Work: Managing Distributed Teams Across Timezones" },
            category: { fr: "Bonnes pratiques", en: "Best Practices" },
            date: { fr: "28 janv. 2026", en: "Jan 28, 2026" },
            author: "Laurent Atua",
            excerpt: { fr: "Leçons apprises en scalant nos opérations Kinshasa-Tunisie. Outils, rituels et astuces culturelles.", en: "Lessons learned from scaling our Kinshasa-Tunisia operations. Tools, rituals, and culture hacks." },
            image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1471&auto=format&fit=crop"
        },
        {
            id: 3,
            slug: 'fintech-regulations-cemac',
            title: { fr: "Réglementations Fintech en CEMAC : ce qu'il faut savoir", en: "Fintech regulations in CEMAC: What you need to know" },
            category: { fr: "Légal & Conformité", en: "Legal & Compliance" },
            date: { fr: "10 janv. 2026", en: "Jan 10, 2026" },
            author: "Sarah Ben Ali",
            excerpt: { fr: "Analyse approfondie des nouvelles réglementations bancaires affectant les opérateurs mobile money en Afrique centrale.", en: "A deep dive into new banking regulations affecting mobile money operators in Central Africa." },
            image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1470&auto=format&fit=crop"
        },
    ];

    return (
        <div className="bg-white min-h-screen">
            {/* ═══════ HERO ═══════ */}
            <section className="relative w-full min-h-[50vh] flex items-center overflow-hidden bg-[#0c1f36]">
                <div className="absolute inset-0 z-0"><Image src="https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?q=80&w=2069&auto=format&fit=crop" alt="Blog" fill className="object-cover opacity-[0.08]" priority /></div>
                <div className="absolute inset-0 z-[1]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(27,106,179,0.06) 1px, transparent 0)', backgroundSize: '48px 48px' }}></div>
                <div ref={hero.ref} className={`container relative z-10 px-6 mx-auto text-center pt-32 pb-20 ${hero.className}`}>
                    <h1 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight">{t('blog.hero.title')}</h1>
                    <p className="text-lg md:text-xl text-gray-300/70 max-w-2xl mx-auto leading-relaxed">{t('blog.hero.subtitle')}</p>
                </div>
            </section>

            {/* ═══════ POSTS ═══════ */}
            <section className="py-24 md:py-32 bg-[#f8fafb]">
                <div className="container mx-auto px-6 max-w-6xl">
                    <div ref={cards.ref} className={`grid md:grid-cols-2 lg:grid-cols-3 gap-8 ${cards.className}`}>
                        {posts.map(post => (
                            <Link key={post.id} href={`/blog/${post.slug}`} className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100/60 flex flex-col h-full cursor-pointer">
                                <div className="relative h-52 w-full overflow-hidden">
                                    <Image src={post.image} alt={post.title[locale]} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-gray-900 uppercase tracking-wider shadow-sm">
                                        {post.category[locale]}
                                    </div>
                                </div>
                                <div className="p-8 flex flex-col flex-grow">
                                    <div className="flex items-center gap-4 text-xs text-gray-400 mb-4">
                                        <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {post.date[locale]}</span>
                                        <span className="flex items-center gap-1"><User className="w-3 h-3" /> {post.author}</span>
                                    </div>
                                    <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-[#1B6AB3] transition-colors duration-300 leading-tight">{post.title[locale]}</h3>
                                    <p className="text-gray-500 text-sm leading-relaxed mb-6 line-clamp-3">{post.excerpt[locale]}</p>
                                    <div className="mt-auto pt-6 border-t border-gray-100 flex items-center text-[#1B6AB3] font-bold text-sm gap-2 group-hover:gap-3 transition-all">
                                        {t('blog.readArticle')} <ArrowRight className="w-4 h-4" />
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════ NEWSLETTER ═══════ */}
            <section className="py-20 bg-white border-t border-gray-100">
                <div ref={newsletter.ref} className={`container mx-auto px-6 max-w-xl text-center ${newsletter.className}`}>
                    <h2 className="text-2xl font-black text-gray-900 mb-4 tracking-tight">{t('blog.newsletter.title')}</h2>
                    <p className="text-gray-500 mb-8">{t('blog.newsletter.subtitle')}</p>
                    <div className="flex gap-2">
                        <input type="email" placeholder={t('blog.newsletter.placeholder')} className="flex-1 px-5 py-3 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-[#1B6AB3] focus:border-[#1B6AB3] outline-none text-gray-900" />
                        <Button className="bg-[#1B6AB3] hover:bg-[#145A96] text-white rounded-2xl">{t('blog.newsletter.btn')}</Button>
                    </div>
                </div>
            </section>
        </div>
    );
}
