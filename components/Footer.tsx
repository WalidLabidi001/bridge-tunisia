"use client";

import Link from "next/link";
import Image from "next/image";
import { useTranslation } from "@/lib/i18n";
import { useRevealUp, useRevealStagger } from "@/hooks/useScrollReveal";

export default function Footer() {
    const { t } = useTranslation();
    const brand = useRevealUp();
    const cols = useRevealStagger();

    return (
        <footer className="bg-[#0c1f36] text-white relative overflow-hidden">
            {/* Subtle decorative elements */}
            <div className="absolute top-0 right-0 w-72 h-72 bg-[#1B6AB3]/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#E8841A]/5 rounded-full blur-3xl"></div>

            <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 relative z-10">
                <div ref={cols.ref} className={`grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 ${cols.className}`}>
                    {/* ── Brand ── */}
                    <div className="lg:col-span-1">
                        <Link href="/" className="flex items-center gap-2.5 mb-4">
                            <div className="relative w-10 h-10">
                                <Image src="/logo.png" alt="TunCoTalents" fill className="object-contain" />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-lg font-extrabold tracking-tight leading-none">
                                    <span className="text-[#4A9FE5]">TunCo</span><span className="text-[#E8841A]">Talents</span>
                                </span>
                            </div>
                        </Link>
                        <p className="text-sm text-gray-400 leading-relaxed max-w-xs">{t('footer.tagline')}</p>
                    </div>

                    {/* ── Services ── */}
                    <div>
                        <h4 className="text-xs font-bold text-white/60 uppercase tracking-[0.2em] mb-5">{t('footer.services')}</h4>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li><Link href="/services/staff-augmentation" className="hover:text-[#E8841A] transition-colors duration-200">{t('footer.staffAug')}</Link></li>
                            <li><Link href="/services/outsourcing" className="hover:text-[#E8841A] transition-colors duration-200">{t('footer.outsourcing')}</Link></li>
                            <li><Link href="/services/consulting" className="hover:text-[#E8841A] transition-colors duration-200">{t('footer.consulting')}</Link></li>
                            <li><Link href="/services/training" className="hover:text-[#E8841A] transition-colors duration-200">{t('footer.training')}</Link></li>
                        </ul>
                    </div>

                    {/* ── Company ── */}
                    <div>
                        <h4 className="text-xs font-bold text-white/60 uppercase tracking-[0.2em] mb-5">{t('footer.company')}</h4>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li><Link href="/about" className="hover:text-[#E8841A] transition-colors duration-200">{t('footer.about')}</Link></li>
                            <li><Link href="/careers" className="hover:text-[#E8841A] transition-colors duration-200">{t('footer.careers')}</Link></li>
                            <li><Link href="/blog" className="hover:text-[#E8841A] transition-colors duration-200">{t('footer.blog')}</Link></li>
                            <li><Link href="/contact" className="hover:text-[#E8841A] transition-colors duration-200">{t('footer.contact')}</Link></li>
                        </ul>
                    </div>

                    {/* ── Contact ── */}
                    <div>
                        <h4 className="text-xs font-bold text-white/60 uppercase tracking-[0.2em] mb-5">{t('footer.contactInfo')}</h4>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li>Sfax, Tunisie — Route Soukra km 4</li>
                            <li>Kinshasa, RDC — Anc. Galeries Présidentielles, 1M3</li>
                            <li><a href="mailto:contact@smartways-innovation.com" className="text-[#4A9FE5] hover:text-white transition-colors">contact@smartways-innovation.com</a></li>
                            <li><a href="mailto:direction@groupe-atuajunior.com" className="text-[#4A9FE5] hover:text-white transition-colors">direction@groupe-atuajunior.com</a></li>
                            <li><a href="tel:+21620406511" className="hover:text-white transition-colors">+216 20 406 511</a></li>
                            <li><a href="tel:+243827445329" className="hover:text-white transition-colors">+243 827 445 329</a></li>
                        </ul>
                    </div>
                </div>

                <div className="mt-14 border-t border-white/[0.06] pt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <p className="text-xs text-gray-500">© {new Date().getFullYear()} TunCoTalents. {t('footer.copyright')}</p>
                    <div className="flex gap-6 text-xs text-gray-500">
                        <Link href="/privacy" className="hover:text-white transition-colors">{t('footer.privacy')}</Link>
                        <Link href="/terms" className="hover:text-white transition-colors">{t('footer.terms')}</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
