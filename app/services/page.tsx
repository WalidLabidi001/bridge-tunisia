"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle, Users, Briefcase, Zap, ShieldCheck, Server } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useTranslation } from "@/lib/i18n";
import { useRevealUp, useRevealLeft, useRevealRight, useRevealScale } from "@/hooks/useScrollReveal";

export default function ServicesPage() {
    const { t } = useTranslation();
    const hero = useRevealUp();
    const s1Left = useRevealLeft();
    const s1Right = useRevealRight(150);
    const s2Left = useRevealLeft();
    const s2Right = useRevealRight(150);
    const s3Left = useRevealLeft();
    const s3Right = useRevealRight(150);
    const cta = useRevealScale();

    return (
        <div className="flex flex-col min-h-screen bg-white">
            {/* ═══════ HERO ═══════ */}
            <section className="relative w-full min-h-[60vh] flex items-center justify-center overflow-hidden bg-[#0c1f36]">
                <div className="absolute inset-0 z-0"><Image src="https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=2070&auto=format&fit=crop" alt="Services" fill className="object-cover opacity-[0.08]" priority /></div>
                <div className="absolute inset-0 z-[1]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(27,106,179,0.06) 1px, transparent 0)', backgroundSize: '48px 48px' }}></div>
                <div ref={hero.ref} className={`container relative z-10 px-6 mx-auto text-center pt-32 pb-20 ${hero.className}`}>
                    <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white mb-8 leading-[1.08] whitespace-pre-line">{t('services.hero.title')}</h1>
                    <p className="text-lg md:text-xl text-gray-300/70 max-w-2xl mx-auto leading-relaxed">{t('services.hero.subtitle')}</p>
                </div>
            </section>

            {/* ═══════ SERVICES ═══════ */}
            <section className="py-24 md:py-32 bg-white">
                <div className="container mx-auto px-6 max-w-6xl space-y-28">
                    {/* Staff Aug */}
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div ref={s1Left.ref} className={`order-2 md:order-1 relative h-[400px] rounded-3xl overflow-hidden shadow-xl group ${s1Left.className}`}>
                            <Image src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop" alt="Staff" fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                        </div>
                        <div ref={s1Right.ref} className={`order-1 md:order-2 ${s1Right.className}`}>
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#E8F1FA] text-[#1B6AB3] rounded-full text-sm font-bold mb-5"><Users className="w-4 h-4" /> {t('services.staffAug.badge')}</div>
                            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-6 tracking-tight">{t('services.staffAug.title')}</h2>
                            <p className="text-gray-500 mb-6 text-lg leading-relaxed">{t('services.staffAug.desc')}</p>
                            <ul className="space-y-3 mb-8">{[t('services.staffAug.feat1'), t('services.staffAug.feat2'), t('services.staffAug.feat3')].map(f => (<li key={f} className="flex gap-3 text-gray-700 font-medium"><CheckCircle className="text-emerald-500 w-5 h-5 flex-shrink-0" /> {f}</li>))}</ul>
                            <Link href="/services/staff-augmentation"><Button className="bg-[#1B6AB3] hover:bg-[#145A96] text-white rounded-2xl">{t('services.staffAug.cta')} <ArrowRight className="ml-2 w-4 h-4" /></Button></Link>
                        </div>
                    </div>
                    {/* Delivery */}
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div ref={s2Left.ref} className={s2Left.className}>
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#FDF0E2] text-[#E8841A] rounded-full text-sm font-bold mb-5"><Briefcase className="w-4 h-4" /> {t('services.delivery.badge')}</div>
                            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-6 tracking-tight">{t('services.delivery.title')}</h2>
                            <p className="text-gray-500 mb-6 text-lg leading-relaxed">{t('services.delivery.desc')}</p>
                            <ul className="space-y-3 mb-8">{[t('services.delivery.feat1'), t('services.delivery.feat2'), t('services.delivery.feat3')].map(f => (<li key={f} className="flex gap-3 text-gray-700 font-medium"><CheckCircle className="text-[#E8841A] w-5 h-5 flex-shrink-0" /> {f}</li>))}</ul>
                            <Link href="/services/outsourcing"><Button className="bg-[#E8841A] hover:bg-[#CC7015] text-white rounded-2xl">{t('services.delivery.cta')} <ArrowRight className="ml-2 w-4 h-4" /></Button></Link>
                        </div>
                        <div ref={s2Right.ref} className={`relative h-[400px] rounded-3xl overflow-hidden shadow-xl group ${s2Right.className}`}>
                            <Image src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2032&auto=format&fit=crop" alt="Delivery" fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                        </div>
                    </div>
                    {/* Consulting */}
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div ref={s3Left.ref} className={`order-2 md:order-1 relative h-[400px] rounded-3xl overflow-hidden shadow-xl group ${s3Left.className}`}>
                            <Image src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070&auto=format&fit=crop" alt="Consulting" fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                        </div>
                        <div ref={s3Right.ref} className={`order-1 md:order-2 ${s3Right.className}`}>
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#E8F1FA] text-[#1B6AB3] rounded-full text-sm font-bold mb-5"><Zap className="w-4 h-4" /> {t('services.consulting.badge')}</div>
                            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-6 tracking-tight">{t('services.consulting.title')}</h2>
                            <p className="text-gray-500 mb-6 text-lg leading-relaxed">{t('services.consulting.desc')}</p>
                            <div className="grid grid-cols-2 gap-4 mb-8">
                                <div className="p-5 bg-[#f8fafb] rounded-2xl border border-gray-100/60"><Server className="w-6 h-6 text-[#1B6AB3] mb-2" /><div className="font-bold text-gray-900 text-sm">{t('services.consulting.cloudMigration')}</div></div>
                                <div className="p-5 bg-[#f8fafb] rounded-2xl border border-gray-100/60"><ShieldCheck className="w-6 h-6 text-[#1B6AB3] mb-2" /><div className="font-bold text-gray-900 text-sm">{t('services.consulting.cyberAudit')}</div></div>
                            </div>
                            <Link href="/services/consulting"><Button className="bg-[#1B6AB3] hover:bg-[#145A96] text-white rounded-2xl">{t('services.consulting.cta')} <ArrowRight className="ml-2 w-4 h-4" /></Button></Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════ CTA ═══════ */}
            <section className="py-20 bg-[#0c1f36] text-white text-center relative overflow-hidden">
                <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(27,106,179,0.08) 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#E8841A]/8 rounded-full blur-[80px]"></div>
                <div ref={cta.ref} className={`container mx-auto px-6 max-w-4xl relative z-10 ${cta.className}`}>
                    <h2 className="text-3xl md:text-5xl font-black mb-6 tracking-tight">{t('services.cta.title')}</h2>
                    <p className="text-xl text-gray-300/70 mb-10">{t('services.cta.subtitle')}</p>
                    <Link href="/contact"><Button size="xl" className="bg-[#E8841A] hover:bg-[#CC7015] text-white border-none rounded-2xl font-bold">{t('services.cta.btn')}</Button></Link>
                </div>
            </section>
        </div>
    );
}
