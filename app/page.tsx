"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle, Globe, Users, Zap, Briefcase, ShieldCheck, Code, Star } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useTranslation } from "@/lib/i18n";
import { useRevealUp, useRevealLeft, useRevealRight, useRevealStagger, useRevealScale } from "@/hooks/useScrollReveal";

export default function Home() {
  const { t } = useTranslation();
  const heroText = useRevealUp();
  const heroImg = useRevealRight(200);
  const servicesHeader = useRevealUp();
  const servicesCards = useRevealStagger();
  const whyImg = useRevealLeft();
  const whyContent = useRevealRight(150);
  const cta = useRevealScale();

  return (
    <div className="flex flex-col min-h-screen bg-white">

      {/* ═══════ HERO ═══════ */}
      <section className="relative w-full min-h-[90vh] flex items-center overflow-hidden bg-[#0c1f36]">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <Image src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop" alt="Technology" fill className="object-cover opacity-[0.07]" priority />
        </div>
        <div className="absolute inset-0 z-[1]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(27,106,179,0.06) 1px, transparent 0)', backgroundSize: '48px 48px' }}></div>
        <div className="absolute top-20 -left-40 w-[600px] h-[600px] bg-[#1B6AB3]/10 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-0 -right-40 w-[500px] h-[500px] bg-[#E8841A]/8 rounded-full blur-[100px]"></div>

        <div className="container relative z-10 px-6 mx-auto pt-32 pb-20">
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-20">
            {/* Text */}
            <div ref={heroText.ref} className={`flex-1 max-w-3xl text-center lg:text-left ${heroText.className}`}>
              <div className="inline-flex items-center px-4 py-2 mb-8 text-sm font-semibold text-[#4A9FE5] bg-white/[0.04] rounded-full border border-[#1B6AB3]/20 backdrop-blur-sm">
                <span className="w-2 h-2 mr-2 bg-emerald-400 rounded-full animate-pulse"></span>
                {t('home.badge')}
              </div>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tight text-white mb-8 leading-[1.08]">
                {t('home.hero.title1')} <br />
                <span className="text-[#E8841A]">{t('home.hero.title2')}</span>
              </h1>
              <p className="mb-5 text-lg md:text-xl text-gray-300/80 leading-relaxed max-w-2xl">
                {t('home.hero.subtitle')}
              </p>
              <p className="mb-10 text-lg text-white/90">
                <strong className="font-semibold text-[#4A9FE5]">{t('home.hero.staffAug')}</strong>
                <span className="text-gray-500 mx-2">·</span>
                <strong className="font-semibold text-[#4A9FE5]">{t('home.hero.consulting')}</strong>
                <span className="text-gray-500 mx-2">·</span>
                <strong className="font-semibold text-[#4A9FE5]">{t('home.hero.delivery')}</strong>
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link href="/contact">
                  <Button size="xl" className="rounded-2xl shadow-xl shadow-[#E8841A]/20 w-full sm:w-auto bg-[#E8841A] hover:bg-[#CC7015] text-white border-none font-bold">
                    {t('home.hero.cta1')} <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Link href="/services">
                  <Button variant="outline" size="xl" className="rounded-2xl border-white/15 text-white hover:bg-white/10 w-full sm:w-auto">
                    {t('home.hero.cta2')}
                  </Button>
                </Link>
              </div>

              {/* Trust */}
              <div className="mt-12 flex items-center gap-8 justify-center lg:justify-start text-sm font-medium text-gray-400">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map(i => <div key={i} className="w-8 h-8 rounded-full border-2 border-[#0c1f36] bg-gray-600"></div>)}
                  </div>
                  <span>50+ {t('home.hero.partners')}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-[#E8841A] fill-current" />
                  <span>4.9/5</span>
                </div>
              </div>
            </div>

            {/* Hero Visual */}
            <div ref={heroImg.ref} className={`flex-1 w-full max-w-lg hidden lg:block relative group ${heroImg.className}`}>
              <div className="absolute -inset-1 bg-gradient-to-r from-[#1B6AB3] to-[#E8841A] rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-700"></div>
              <div className="relative rounded-3xl border border-white/10 shadow-2xl overflow-hidden aspect-[4/3]">
                <Image src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop" alt="Team" fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-[#0c1f36]/30"></div>
                <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-5 rounded-2xl shadow-lg animate-float">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600">
                      <CheckCircle className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 text-sm">{t('home.hero.projectDelivered')}</p>
                      <p className="text-xs text-gray-500">{t('home.hero.onTime')}</p>
                    </div>
                    <div className="ml-auto font-mono text-emerald-600 text-lg font-bold">100%</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ SERVICES ═══════ */}
      <section className="py-24 md:py-32 bg-[#f8fafb]">
        <div className="container mx-auto px-6 max-w-7xl">
          <div ref={servicesHeader.ref} className={`text-center mb-20 max-w-3xl mx-auto ${servicesHeader.className}`}>
            <p className="text-sm font-bold text-[#1B6AB3] uppercase tracking-[0.2em] mb-4">{t('home.services.label')}</p>
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 tracking-tight mb-6">{t('home.services.title')}</h2>
            <p className="text-xl text-gray-500">{t('home.services.subtitle')}</p>
          </div>

          <div ref={servicesCards.ref} className={`grid md:grid-cols-3 gap-8 ${servicesCards.className}`}>
            {[
              { color: '#1B6AB3', icon: <Users className="w-6 h-6" />, titleKey: 'home.staffAug.title', descKey: 'home.staffAug.desc', f1: 'home.staffAug.feat1', f2: 'home.staffAug.feat2', ctaKey: 'home.staffAug.cta', href: '/services/staff-augmentation', img: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=800&q=80' },
              { color: '#E8841A', icon: <Briefcase className="w-6 h-6" />, titleKey: 'home.delivery.title', descKey: 'home.delivery.desc', f1: 'home.delivery.feat1', f2: 'home.delivery.feat2', ctaKey: 'home.delivery.cta', href: '/services/outsourcing', img: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80' },
              { color: '#1B6AB3', icon: <Zap className="w-6 h-6" />, titleKey: 'home.consulting.title', descKey: 'home.consulting.desc', f1: 'home.consulting.feat1', f2: 'home.consulting.feat2', ctaKey: 'home.consulting.cta', href: '/services/consulting', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80' },
            ].map((s) => (
              <div key={s.titleKey} className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100/60 flex flex-col h-full">
                <div className="relative h-48 overflow-hidden">
                  <Image src={s.img} alt={t(s.titleKey)} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, ${s.color}99 0%, ${s.color}dd 100%)` }}></div>
                  <div className="absolute bottom-4 left-6 text-white font-bold text-lg flex items-center gap-2">{s.icon} {t(s.titleKey)}</div>
                </div>
                <div className="p-8 flex flex-col flex-1">
                  <p className="text-gray-600 mb-5 leading-relaxed">{t(s.descKey)}</p>
                  <ul className="space-y-3 text-sm text-gray-500 mb-8">
                    <li className="flex gap-2 items-center"><div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: s.color }}></div> {t(s.f1)}</li>
                    <li className="flex gap-2 items-center"><div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: s.color }}></div> {t(s.f2)}</li>
                  </ul>
                  <div className="mt-auto">
                    <Link href={s.href}>
                      <Button variant="outline" className="w-full justify-between hover:bg-[#E8F1FA] hover:text-[#1B6AB3] hover:border-[#1B6AB3]/20 rounded-xl">
                        {t(s.ctaKey)} <ArrowRight className="w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ WHY US ═══════ */}
      <section className="py-24 md:py-32 bg-white overflow-hidden">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div ref={whyImg.ref} className={`relative h-[550px] rounded-3xl overflow-hidden shadow-2xl ${whyImg.className}`}>
              <Image src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?q=80&w=1469&auto=format&fit=crop" alt="Collaboration" fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0c1f36]/90 via-transparent to-transparent"></div>
              <div className="absolute bottom-10 left-10 right-10 text-white max-w-sm">
                <p className="text-lg font-light italic opacity-90">{t('home.why.quote')}</p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/20"></div>
                  <div>
                    <p className="font-bold text-sm">Jean-Marc D.</p>
                    <p className="text-xs opacity-75">CTO, Fintech France</p>
                  </div>
                </div>
              </div>
            </div>

            <div ref={whyContent.ref} className={whyContent.className}>
              <p className="text-sm font-bold text-[#1B6AB3] uppercase tracking-[0.2em] mb-4">{t('home.why.label')}</p>
              <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-8 leading-tight tracking-tight whitespace-pre-line">{t('home.why.title')}</h2>
              <p className="text-lg text-gray-500 mb-12 leading-relaxed">{t('home.why.subtitle')}</p>
              <div className="space-y-8">
                {[
                  { icon: <Globe className="w-7 h-7" />, titleKey: 'home.why.timezone.title', descKey: 'home.why.timezone.desc' },
                  { icon: <Code className="w-7 h-7" />, titleKey: 'home.why.education.title', descKey: 'home.why.education.desc' },
                  { icon: <ShieldCheck className="w-7 h-7" />, titleKey: 'home.why.security.title', descKey: 'home.why.security.desc' },
                ].map((item) => (
                  <div key={item.titleKey} className="flex gap-6 group">
                    <div className="w-14 h-14 rounded-2xl bg-[#E8F1FA] flex items-center justify-center flex-shrink-0 text-[#1B6AB3] group-hover:bg-[#1B6AB3] group-hover:text-white transition-colors duration-300">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2 text-gray-900">{t(item.titleKey)}</h3>
                      <p className="text-gray-500 leading-relaxed">{t(item.descKey)}</p>
                    </div>
                  </div>
                ))}
              </div>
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
            <h2 className="text-3xl md:text-5xl font-black mb-6 tracking-tight">{t('home.cta.title')}</h2>
            <p className="text-xl text-gray-300/70 mb-10">{t('home.cta.subtitle')}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="xl" className="bg-[#E8841A] hover:bg-[#CC7015] text-white border-none shadow-xl rounded-2xl font-bold w-full sm:w-auto">
                  {t('home.cta.btn1')}
                </Button>
              </Link>
              <Link href="/services">
                <Button size="xl" variant="outline" className="text-white border-white/15 hover:bg-white/10 rounded-2xl w-full sm:w-auto">
                  {t('home.cta.btn2')}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
