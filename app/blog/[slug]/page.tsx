"use client";

import { use } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar, User, ArrowLeft } from 'lucide-react';
import { Button } from "@/components/ui/Button";
import { useTranslation } from "@/lib/i18n";
import { useRevealUp, useRevealStagger } from "@/hooks/useScrollReveal";

const postsData: Record<string, {
    titleFr: string; titleEn: string;
    categoryFr: string; categoryEn: string;
    dateFr: string; dateEn: string;
    author: string;
    image: string;
    paragraphs: string[];
}> = {
    'tunisia-tech-hub': {
        titleFr: "Pourquoi la Tunisie est le prochain pôle tech pour l'Afrique francophone",
        titleEn: "Why Tunisia is the Next Tech Hub for Francophone Africa",
        categoryFr: "Analyse de marché", categoryEn: "Market Analysis",
        dateFr: "14 fév. 2026", dateEn: "Feb 14, 2026",
        author: "Walid Kaddour",
        image: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?q=80&w=1505&auto=format&fit=crop",
        paragraphs: ['blog.post1.p1', 'blog.post1.p2', 'blog.post1.p3'],
    },
    'remote-teams-management': {
        titleFr: "Travail distribué : gérer des équipes à travers les fuseaux horaires",
        titleEn: "Remote Work: Managing Distributed Teams Across Timezones",
        categoryFr: "Bonnes pratiques", categoryEn: "Best Practices",
        dateFr: "28 janv. 2026", dateEn: "Jan 28, 2026",
        author: "Laurent Atua",
        image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1471&auto=format&fit=crop",
        paragraphs: ['blog.post2.p1', 'blog.post2.p2', 'blog.post2.p3'],
    },
    'fintech-regulations-cemac': {
        titleFr: "Réglementations Fintech en CEMAC : ce qu'il faut savoir",
        titleEn: "Fintech regulations in CEMAC: What you need to know",
        categoryFr: "Légal & Conformité", categoryEn: "Legal & Compliance",
        dateFr: "10 janv. 2026", dateEn: "Jan 10, 2026",
        author: "Sarah Ben Ali",
        image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1470&auto=format&fit=crop",
        paragraphs: ['blog.post3.p1', 'blog.post3.p2', 'blog.post3.p3'],
    },
};

const slugs = Object.keys(postsData);

export default function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = use(params);
    const { t, locale } = useTranslation();
    const hero = useRevealUp();
    const body = useRevealUp();
    const related = useRevealStagger();

    const post = postsData[slug];

    if (!post) {
        return (
            <div className="min-h-screen bg-white flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-4xl font-black text-gray-900 mb-4">404</h1>
                    <p className="text-gray-500 mb-8">Article non trouvé</p>
                    <Link href="/blog"><Button className="bg-[#1B6AB3] text-white rounded-2xl">{t('blog.back')}</Button></Link>
                </div>
            </div>
        );
    }

    const title = locale === 'fr' ? post.titleFr : post.titleEn;
    const category = locale === 'fr' ? post.categoryFr : post.categoryEn;
    const date = locale === 'fr' ? post.dateFr : post.dateEn;
    const otherSlugs = slugs.filter(s => s !== slug).slice(0, 2);

    return (
        <div className="bg-white min-h-screen">
            {/* HERO */}
            <section className="relative w-full min-h-[50vh] flex items-end bg-[#0c1f36] overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image src={post.image} alt={title} fill className="object-cover opacity-[0.15]" priority />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c1f36] via-[#0c1f36]/80 to-transparent z-[1]"></div>
                <div ref={hero.ref} className={`container relative z-10 px-6 mx-auto pt-32 pb-16 ${hero.className}`}>
                    <Link href="/blog" className="inline-flex items-center gap-2 text-[#4A9FE5] text-sm font-semibold mb-6 hover:text-white transition-colors">
                        <ArrowLeft className="w-4 h-4" /> {t('blog.back')}
                    </Link>
                    <div className="bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-white uppercase tracking-wider inline-block mb-4">
                        {category}
                    </div>
                    <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1] max-w-4xl mb-6">
                        {title}
                    </h1>
                    <div className="flex items-center gap-6 text-sm text-gray-400">
                        <span className="flex items-center gap-2"><Calendar className="w-4 h-4" /> {date}</span>
                        <span className="flex items-center gap-2"><User className="w-4 h-4" /> {post.author}</span>
                    </div>
                </div>
            </section>

            {/* ARTICLE BODY */}
            <section className="py-16 md:py-24">
                <div ref={body.ref} className={`container mx-auto px-6 max-w-3xl ${body.className}`}>
                    <div className="space-y-8">
                        {post.paragraphs.map((pKey, i) => (
                            <p key={i} className="text-lg text-gray-700 leading-[1.9]">
                                {t(pKey)}
                            </p>
                        ))}
                    </div>

                    {/* SHARE */}
                    <div className="mt-16 pt-8 border-t border-gray-100">
                        <h3 className="text-sm font-bold text-gray-500 uppercase tracking-[0.2em] mb-4">{t('blog.shareTitle')}</h3>
                        <div className="flex gap-3">
                            {['LinkedIn', 'Twitter', 'Email'].map(platform => (
                                <button key={platform} className="px-4 py-2 bg-gray-100 text-gray-600 rounded-xl text-sm font-semibold hover:bg-[#E8F1FA] hover:text-[#1B6AB3] transition-colors">
                                    {platform}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* RELATED */}
            <section className="py-16 bg-[#f8fafb] border-t border-gray-100">
                <div className="container mx-auto px-6 max-w-5xl">
                    <h2 className="text-2xl font-black text-gray-900 mb-10 tracking-tight">{t('blog.relatedTitle')}</h2>
                    <div ref={related.ref} className={`grid md:grid-cols-2 gap-8 ${related.className}`}>
                        {otherSlugs.map(s => {
                            const p = postsData[s];
                            return (
                                <Link key={s} href={`/blog/${s}`} className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100/60">
                                    <div className="relative h-48 overflow-hidden">
                                        <Image src={p.image} alt={locale === 'fr' ? p.titleFr : p.titleEn} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                                    </div>
                                    <div className="p-6">
                                        <h3 className="text-lg font-bold text-gray-900 group-hover:text-[#1B6AB3] transition-colors leading-tight mb-3">
                                            {locale === 'fr' ? p.titleFr : p.titleEn}
                                        </h3>
                                        <div className="flex items-center text-[#1B6AB3] font-bold text-sm gap-2 group-hover:gap-3 transition-all">
                                            {t('blog.readArticle')} <ArrowRight className="w-4 h-4" />
                                        </div>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </section>
        </div>
    );
}
