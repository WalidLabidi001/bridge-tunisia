"use client";

import Link from "next/link";
import Image from "next/image";
import { Award, BookOpen, GraduationCap, Users, ArrowRight } from 'lucide-react';
import { Button } from "@/components/ui/Button";
import { useTranslation } from "@/lib/i18n";
import { useRevealUp, useRevealStagger, useRevealScale } from "@/hooks/useScrollReveal";

export default function Training() {
    const { t } = useTranslation();
    const hero = useRevealUp();
    const coursesHeader = useRevealUp();
    const coursesCards = useRevealStagger();
    const cta = useRevealScale();

    const courses = [
        {
            icon: <Award className="w-7 h-7" />,
            color: '#E8841A',
            bg: '#FDF0E2',
            titleKey: 'training.course1.title',
            descKey: 'training.course1.desc',
            tags: ['training.course1.tag1', 'training.course1.tag2'],
            img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
        },
        {
            icon: <BookOpen className="w-7 h-7" />,
            color: '#1B6AB3',
            bg: '#E8F1FA',
            titleKey: 'training.course2.title',
            descKey: 'training.course2.desc',
            tags: ['training.course2.tag1', 'training.course2.tag2'],
            img: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
        },
        {
            icon: <Users className="w-7 h-7" />,
            color: '#10B981',
            bg: '#ecfdf5',
            titleKey: 'training.course3.title',
            descKey: 'training.course3.desc',
            tags: ['training.course3.tag1', 'training.course3.tag2'],
            img: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80',
        },
    ];

    return (
        <div className="bg-white min-h-screen">

            {/* ═══════ HERO ═══════ */}
            <section className="relative w-full min-h-[65vh] flex items-center bg-[#0c1f36] overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop" alt="Training" fill className="object-cover opacity-[0.08]" priority />
                </div>
                <div className="absolute inset-0 z-[1]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(27,106,179,0.06) 1px, transparent 0)', backgroundSize: '48px 48px' }}></div>
                <div className="absolute top-1/3 -left-40 w-[500px] h-[500px] bg-[#1B6AB3]/10 rounded-full blur-[100px]"></div>
                <div className="absolute bottom-0 -right-40 w-[400px] h-[400px] bg-[#E8841A]/8 rounded-full blur-[100px]"></div>

                <div ref={hero.ref} className={`container relative z-10 px-6 mx-auto pt-32 pb-20 ${hero.className}`}>
                    <div className="max-w-3xl">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/[0.04] text-[#4A9FE5] rounded-full text-sm font-semibold mb-8 border border-[#1B6AB3]/20 backdrop-blur-sm">
                            <GraduationCap className="w-4 h-4" /> {t('nav.training')}
                        </div>
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-8 leading-[1.08] tracking-tight">
                            {t('training.hero.title1')} <br />
                            <span className="text-[#E8841A]">{t('training.hero.title2')}</span>
                        </h1>
                        <p className="text-lg md:text-xl text-gray-300/80 mb-10 max-w-2xl leading-relaxed">
                            {t('training.hero.subtitle')}
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link href="/contact">
                                <Button size="xl" className="rounded-2xl shadow-xl shadow-[#E8841A]/20 w-full sm:w-auto bg-[#E8841A] hover:bg-[#CC7015] text-white border-none font-bold">
                                    {t('training.hero.cta')} <ArrowRight className="ml-2 w-5 h-5" />
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════ COURSES ═══════ */}
            <section className="py-24 md:py-32 bg-[#f8fafb]">
                <div className="container mx-auto px-6 max-w-7xl">
                    <div ref={coursesHeader.ref} className={`text-center mb-20 max-w-3xl mx-auto ${coursesHeader.className}`}>
                        <p className="text-sm font-bold text-[#1B6AB3] uppercase tracking-[0.2em] mb-4">{t('training.courses.label')}</p>
                        <h2 className="text-3xl md:text-5xl font-black text-gray-900 tracking-tight mb-6">{t('training.courses.title')}</h2>
                        <p className="text-xl text-gray-500">{t('training.courses.subtitle')}</p>
                    </div>

                    <div ref={coursesCards.ref} className={`grid md:grid-cols-3 gap-8 ${coursesCards.className}`}>
                        {courses.map((course) => (
                            <div key={course.titleKey} className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100/60 flex flex-col h-full">
                                <div className="relative h-48 overflow-hidden">
                                    <Image src={course.img} alt={t(course.titleKey)} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                                    <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, ${course.color}99 0%, ${course.color}dd 100%)` }}></div>
                                    <div className="absolute bottom-4 left-6 text-white font-bold text-lg flex items-center gap-2">
                                        {course.icon} {t(course.titleKey)}
                                    </div>
                                </div>
                                <div className="p-8 flex flex-col flex-1">
                                    <p className="text-gray-500 mb-5 leading-relaxed">{t(course.descKey)}</p>
                                    <div className="flex gap-2 mt-auto">
                                        {course.tags.map((tagKey) => (
                                            <span key={tagKey} className="px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full" style={{ backgroundColor: course.bg, color: course.color }}>
                                                {t(tagKey)}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════ CTA ═══════ */}
            <section className="py-20 container mx-auto px-6">
                <div ref={cta.ref} className={`bg-[#0c1f36] rounded-3xl p-12 md:p-24 text-center text-white shadow-2xl relative overflow-hidden ${cta.className}`}>
                    <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(27,106,179,0.08) 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
                    <div className="absolute top-0 right-0 w-64 h-64 bg-[#1B6AB3]/10 rounded-full blur-[80px]"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#E8841A]/8 rounded-full blur-[80px]"></div>
                    <div className="relative z-10 max-w-3xl mx-auto">
                        <h2 className="text-3xl md:text-5xl font-black mb-6 tracking-tight">{t('training.cta.title')}</h2>
                        <p className="text-xl text-gray-300/70 mb-10">{t('training.cta.subtitle')}</p>
                        <Link href="/contact">
                            <Button size="xl" className="bg-[#E8841A] hover:bg-[#CC7015] text-white border-none shadow-xl rounded-2xl font-bold">
                                {t('training.cta.btn')} <ArrowRight className="ml-2 w-5 h-5" />
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
