"use client";

import Link from "next/link";
import Image from "next/image";
import { Clock, Code, Users, Zap, Search, ShieldCheck, BarChart, Server, ArrowRight } from 'lucide-react';
import { Button } from "@/components/ui/Button";
import { useTranslation } from "@/lib/i18n";
import { useRevealUp, useRevealLeft, useRevealRight, useRevealStagger, useRevealScale } from "@/hooks/useScrollReveal";

export default function StaffAugmentation() {
    const { t } = useTranslation();
    const hero = useRevealUp();
    const rolesHeader = useRevealUp();
    const rolesGrid = useRevealStagger();
    const processImg = useRevealLeft();
    const processContent = useRevealRight(150);
    const valueProps = useRevealStagger();
    const cta = useRevealScale();

    return (
        <div className="bg-white min-h-screen">

            {/* ═══════ HERO ═══════ */}
            <section className="relative w-full min-h-[65vh] flex items-center bg-[#0c1f36] overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop" alt="Staff Augmentation" fill className="object-cover opacity-[0.08]" priority />
                </div>
                <div className="absolute inset-0 z-[1]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(27,106,179,0.06) 1px, transparent 0)', backgroundSize: '48px 48px' }}></div>
                <div className="absolute top-20 -left-40 w-[600px] h-[600px] bg-[#1B6AB3]/10 rounded-full blur-[100px]"></div>
                <div className="absolute bottom-0 -right-40 w-[500px] h-[500px] bg-[#E8841A]/8 rounded-full blur-[100px]"></div>

                <div ref={hero.ref} className={`container relative z-10 px-6 mx-auto pt-32 pb-20 ${hero.className}`}>
                    <div className="max-w-3xl">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/[0.04] text-[#4A9FE5] rounded-full text-sm font-semibold mb-8 border border-[#1B6AB3]/20 backdrop-blur-sm">
                            <Users className="w-4 h-4" /> {t('services.staffAug.badge')}
                        </div>
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-8 leading-[1.08] tracking-tight">
                            {t('staffAug.hero.title1')} <br />
                            <span className="text-[#E8841A]">{t('staffAug.hero.title2')}</span>
                        </h1>
                        <p className="text-lg md:text-xl text-gray-300/80 mb-10 max-w-2xl leading-relaxed">
                            {t('staffAug.hero.subtitle')}
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link href="/contact">
                                <Button size="xl" className="rounded-2xl shadow-xl shadow-[#E8841A]/20 w-full sm:w-auto bg-[#E8841A] hover:bg-[#CC7015] text-white border-none font-bold">
                                    {t('staffAug.hero.cta1')} <ArrowRight className="ml-2 w-5 h-5" />
                                </Button>
                            </Link>
                            <Link href="#process">
                                <Button variant="outline" size="xl" className="rounded-2xl border-white/15 text-white hover:bg-white/10 w-full sm:w-auto">
                                    {t('staffAug.hero.cta2')}
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════ ROLES GRID ═══════ */}
            <section className="py-24 md:py-32 bg-[#f8fafb]">
                <div className="container mx-auto px-6 max-w-7xl">
                    <div ref={rolesHeader.ref} className={`text-center mb-20 max-w-3xl mx-auto ${rolesHeader.className}`}>
                        <p className="text-sm font-bold text-[#1B6AB3] uppercase tracking-[0.2em] mb-4">{t('staffAug.roles.label')}</p>
                        <h2 className="text-3xl md:text-5xl font-black text-gray-900 tracking-tight mb-6">{t('staffAug.roles.title')}</h2>
                        <p className="text-xl text-gray-500">{t('staffAug.roles.subtitle')}</p>
                    </div>

                    <div ref={rolesGrid.ref} className={`grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 ${rolesGrid.className}`}>
                        {[
                            { role: 'Fullstack JS', stack: 'React, Node, Next', icon: <Code className="w-6 h-6" />, color: '#1B6AB3', bg: '#E8F1FA' },
                            { role: 'DevOps & Cloud', stack: 'AWS, K8s, Terraform', icon: <Zap className="w-6 h-6" />, color: '#E8841A', bg: '#FDF0E2' },
                            { role: t('staffAug.role.data'), stack: 'Python, Spark, Airflow', icon: <BarChart className="w-6 h-6" />, color: '#10B981', bg: '#ecfdf5' },
                            { role: t('staffAug.role.mobile'), stack: 'Flutter, React Native', icon: <Users className="w-6 h-6" />, color: '#8b5cf6', bg: '#f5f3ff' },
                            { role: 'QA Automation', stack: 'Selenium, Cypress', icon: <ShieldCheck className="w-6 h-6" />, color: '#1B6AB3', bg: '#E8F1FA' },
                            { role: 'Java / Spring', stack: 'Microservices, Kafka', icon: <Server className="w-6 h-6" />, color: '#E8841A', bg: '#FDF0E2' },
                            { role: '.NET Core', stack: 'Azure, C#, SQL', icon: <Code className="w-6 h-6" />, color: '#10B981', bg: '#ecfdf5' },
                            { role: 'Python / AI', stack: 'Django, FastAPI, PyTorch', icon: <Search className="w-6 h-6" />, color: '#8b5cf6', bg: '#f5f3ff' },
                        ].map((r) => (
                            <div key={r.role} className="bg-white p-6 rounded-3xl border border-gray-100/60 shadow-sm hover:shadow-xl transition-all duration-300 group text-center cursor-default">
                                <div className="w-14 h-14 mx-auto rounded-2xl flex items-center justify-center mb-4 transition-colors duration-300 group-hover:text-white" style={{ backgroundColor: r.bg, color: r.color }}>
                                    {r.icon}
                                </div>
                                <h3 className="text-lg font-bold text-gray-900 mb-1">{r.role}</h3>
                                <p className="text-xs text-gray-500 font-medium">{r.stack}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════ PROCESS ═══════ */}
            <section id="process" className="py-24 md:py-32 bg-white overflow-hidden">
                <div className="container mx-auto px-6 max-w-7xl">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div ref={processImg.ref} className={`relative h-[550px] rounded-3xl overflow-hidden shadow-2xl lg:order-2 ${processImg.className}`}>
                            <Image src="https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=2070&auto=format&fit=crop" alt="Recruitment Process" fill className="object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0c1f36]/60 via-transparent to-transparent"></div>
                        </div>
                        <div ref={processContent.ref} className={`lg:order-1 ${processContent.className}`}>
                            <p className="text-sm font-bold text-[#1B6AB3] uppercase tracking-[0.2em] mb-4">{t('staffAug.process.label')}</p>
                            <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-8 leading-tight tracking-tight">{t('staffAug.process.title')}</h2>
                            <div className="space-y-0">
                                {[
                                    { num: '01', title: t('staffAug.step1.title'), desc: t('staffAug.step1.desc') },
                                    { num: '02', title: t('staffAug.step2.title'), desc: t('staffAug.step2.desc') },
                                    { num: '03', title: t('staffAug.step3.title'), desc: t('staffAug.step3.desc') },
                                ].map((s, i) => (
                                    <div key={s.num} className="flex gap-6">
                                        <div className="flex flex-col items-center">
                                            <div className="w-12 h-12 bg-[#1B6AB3] text-white rounded-2xl flex items-center justify-center font-bold text-sm">{s.num}</div>
                                            {i < 2 && <div className="w-px flex-1 bg-[#1B6AB3]/20 my-2"></div>}
                                        </div>
                                        <div className="pb-10">
                                            <h3 className="text-lg font-bold text-gray-900 mb-2">{s.title}</h3>
                                            <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════ VALUE PROPS ═══════ */}
            <section className="py-20 bg-[#0c1f36] text-white relative overflow-hidden">
                <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(27,106,179,0.08) 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#1B6AB3]/10 rounded-full blur-[80px]"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#E8841A]/8 rounded-full blur-[80px]"></div>
                <div className="container mx-auto px-6 max-w-6xl relative z-10">
                    <div ref={valueProps.ref} className={`grid md:grid-cols-3 gap-8 text-center ${valueProps.className}`}>
                        <div className="p-8 rounded-3xl bg-white/[0.04] border border-white/10 backdrop-blur-sm">
                            <Clock className="w-12 h-12 text-[#4A9FE5] mx-auto mb-4" />
                            <h3 className="text-xl font-bold mb-2">{t('staffAug.value.fast.title')}</h3>
                            <p className="text-gray-300/70 text-sm">{t('staffAug.value.fast.desc')}</p>
                        </div>
                        <div className="p-8 rounded-3xl bg-white/[0.04] border border-white/10 backdrop-blur-sm">
                            <Users className="w-12 h-12 text-[#E8841A] mx-auto mb-4" />
                            <h3 className="text-xl font-bold mb-2">{t('staffAug.value.scale.title')}</h3>
                            <p className="text-gray-300/70 text-sm">{t('staffAug.value.scale.desc')}</p>
                        </div>
                        <div className="p-8 rounded-3xl bg-white/[0.04] border border-white/10 backdrop-blur-sm">
                            <Zap className="w-12 h-12 text-emerald-400 mx-auto mb-4" />
                            <h3 className="text-xl font-bold mb-2">{t('staffAug.value.zero.title')}</h3>
                            <p className="text-gray-300/70 text-sm">{t('staffAug.value.zero.desc')}</p>
                        </div>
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
                        <h2 className="text-3xl md:text-5xl font-black mb-6 tracking-tight">{t('staffAug.cta.title')}</h2>
                        <p className="text-xl text-gray-300/70 mb-10">{t('staffAug.cta.subtitle')}</p>
                        <Link href="/contact">
                            <Button size="xl" className="bg-[#E8841A] hover:bg-[#CC7015] text-white border-none shadow-xl rounded-2xl font-bold">
                                {t('staffAug.cta.btn')} <ArrowRight className="ml-2 w-5 h-5" />
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
