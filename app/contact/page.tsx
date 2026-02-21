"use client";

import { Mail, MapPin, Phone, Calendar, Send, ExternalLink } from 'lucide-react';
import { useState, useRef } from 'react';
import { useTranslation } from "@/lib/i18n";
import { useRevealUp, useRevealLeft, useRevealRight } from "@/hooks/useScrollReveal";

export default function Contact() {
    const { t } = useTranslation();
    const [submitted, setSubmitted] = useState(false);
    const [sending, setSending] = useState(false);
    const hero = useRevealUp();
    const left = useRevealLeft();
    const right = useRevealRight(150);
    const formRef = useRef<HTMLFormElement>(null);

    const EMAILS = [
        'contact@smartways-innovation.com',
        'direction@groupe-atuajunior.com',
    ];

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSending(true);

        const form = formRef.current;
        if (!form) return;

        const name = (form.elements.namedItem('name') as HTMLInputElement).value;
        const company = (form.elements.namedItem('company') as HTMLInputElement).value;
        const email = (form.elements.namedItem('email') as HTMLInputElement).value;
        const service = (form.elements.namedItem('service') as HTMLSelectElement).value;
        const message = (form.elements.namedItem('message') as HTMLTextAreaElement).value;

        const primaryEmail = 'contact@smartways-innovation.com';
        const ccEmail = 'direction@groupe-atuajunior.com';

        const subject = encodeURIComponent(`[Site Web] Demande de ${name}${company ? ` — ${company}` : ''} — ${service}`);
        const body = encodeURIComponent(
            `Nom : ${name}\n` +
            `Entreprise : ${company || '—'}\n` +
            `E-mail : ${email}\n` +
            `Service : ${service}\n\n` +
            `Message :\n${message}`
        );

        const mailtoLink = `mailto:${primaryEmail}?cc=${ccEmail}&subject=${subject}&body=${body}`;
        window.location.href = mailtoLink;

        setTimeout(() => {
            setSending(false);
            setSubmitted(true);
        }, 1000);
    };

    return (
        <div className="bg-white min-h-screen">
            {/* ═══════ HERO ═══════ */}
            <div className="bg-[#0c1f36] text-white pt-32 pb-20 text-center relative overflow-hidden">
                <div className="absolute inset-0 z-[1]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(27,106,179,0.06) 1px, transparent 0)', backgroundSize: '48px 48px' }}></div>
                <div className="absolute top-0 right-0 w-72 h-72 bg-[#1B6AB3]/10 rounded-full blur-[100px]"></div>
                <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#E8841A]/8 rounded-full blur-[100px]"></div>
                <div ref={hero.ref} className={`relative z-10 ${hero.className}`}>
                    <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">{t('contact.hero.title')}</h1>
                    <p className="text-lg md:text-xl text-gray-300/70 max-w-2xl mx-auto">{t('contact.hero.subtitle')}</p>
                </div>
            </div>

            <div className="container mx-auto px-6 py-20 max-w-6xl">
                <div className="grid md:grid-cols-2 gap-16">
                    {/* ─── Left: Contact Info ─── */}
                    <div ref={left.ref} className={left.className}>
                        <h2 className="text-2xl font-black text-gray-900 mb-8 tracking-tight">{t('contact.details.title')}</h2>
                        <div className="space-y-6">
                            {/* Addresses */}
                            <div className="flex items-start gap-4 group">
                                <div className="w-12 h-12 bg-[#E8F1FA] rounded-2xl flex items-center justify-center text-[#1B6AB3] flex-shrink-0 group-hover:bg-[#1B6AB3] group-hover:text-white transition-colors duration-300">
                                    <MapPin className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900">Sfax, Tunisie</h3>
                                    <p className="text-gray-500">Route Soukra km 4</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4 group">
                                <div className="w-12 h-12 bg-[#E8F1FA] rounded-2xl flex items-center justify-center text-[#1B6AB3] flex-shrink-0 group-hover:bg-[#1B6AB3] group-hover:text-white transition-colors duration-300">
                                    <MapPin className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900">Kinshasa, RDC</h3>
                                    <p className="text-gray-500">Anciennes Galeries Présidentielles, Local 1M3</p>
                                </div>
                            </div>

                            {/* Emails */}
                            <div className="flex items-start gap-4 group">
                                <div className="w-12 h-12 bg-[#E8F1FA] rounded-2xl flex items-center justify-center text-[#1B6AB3] flex-shrink-0 group-hover:bg-[#1B6AB3] group-hover:text-white transition-colors duration-300">
                                    <Mail className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900">{t('contact.email')}</h3>
                                    <a href="mailto:contact@smartways-innovation.com" className="text-[#1B6AB3] hover:underline underline-offset-4 flex items-center gap-1 text-sm font-medium">
                                        contact@smartways-innovation.com <ExternalLink className="w-3 h-3" />
                                    </a>
                                    <a href="mailto:direction@groupe-atuajunior.com" className="text-[#1B6AB3] hover:underline underline-offset-4 flex items-center gap-1 text-sm font-medium mt-1">
                                        direction@groupe-atuajunior.com <ExternalLink className="w-3 h-3" />
                                    </a>
                                </div>
                            </div>

                            {/* Phones */}
                            <div className="flex items-start gap-4 group">
                                <div className="w-12 h-12 bg-[#E8F1FA] rounded-2xl flex items-center justify-center text-[#1B6AB3] flex-shrink-0 group-hover:bg-[#1B6AB3] group-hover:text-white transition-colors duration-300">
                                    <Phone className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900">{t('contact.phone')}</h3>
                                    <a href="tel:+21620406511" className="text-gray-500 hover:text-[#1B6AB3] transition-colors text-sm">
                                        🇹🇳 +216 20 406 511
                                    </a>
                                    <br />
                                    <a href="tel:+243827445329" className="text-gray-500 hover:text-[#1B6AB3] transition-colors text-sm">
                                        🇨🇩 +243 827 445 329
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Quick email buttons */}
                        <div className="mt-10 p-6 bg-[#f8fafb] rounded-3xl border border-gray-100/60">
                            <Calendar className="w-7 h-7 text-[#1B6AB3] mb-4" />
                            <h3 className="font-bold text-gray-900 mb-2 text-lg">{t('contact.booking.title')}</h3>
                            <p className="text-sm text-gray-500 mb-5">{t('contact.directEmail')}</p>
                            <div className="flex flex-col gap-2">
                                <a href={`mailto:${EMAILS.join(',')}`} className="inline-flex items-center justify-center gap-2 bg-[#E8841A] hover:bg-[#CC7015] text-white px-5 py-3 rounded-2xl font-bold transition-colors duration-200 shadow-md shadow-[#E8841A]/20 text-sm">
                                    <Send className="w-4 h-4" /> {t('contact.booking.btn')}
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* ─── Right: Form ─── */}
                    <div ref={right.ref} className={`bg-white p-8 md:p-10 rounded-3xl shadow-lg border border-gray-100/60 ${right.className}`}>
                        {submitted ? (
                            <div className="text-center py-20">
                                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl font-bold">✓</div>
                                <h3 className="text-2xl font-black text-gray-900 mb-2 tracking-tight">{t('contact.form.success.title')}</h3>
                                <p className="text-gray-500">{t('contact.form.success.desc')}</p>
                                <button onClick={() => setSubmitted(false)} className="mt-6 text-[#1B6AB3] font-semibold underline underline-offset-4">{t('contact.form.success.another')}</button>
                            </div>
                        ) : (
                            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                                <p className="text-xs text-gray-400 mb-2 flex items-center gap-1">
                                    <Mail className="w-3 h-3" /> {t('contact.formSentTo')}: {EMAILS.join(' & ')}
                                </p>
                                <div>
                                    <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">{t('contact.form.name')}</label>
                                    <input type="text" id="name" name="name" required className="w-full px-5 py-3 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-[#1B6AB3] focus:border-[#1B6AB3] outline-none text-gray-900" placeholder={t('contact.form.namePlaceholder')} />
                                </div>
                                <div>
                                    <label htmlFor="company" className="block text-sm font-semibold text-gray-700 mb-2">{t('contact.form.company')}</label>
                                    <input type="text" id="company" name="company" className="w-full px-5 py-3 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-[#1B6AB3] focus:border-[#1B6AB3] outline-none text-gray-900" placeholder={t('contact.form.companyPlaceholder')} />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">{t('contact.form.email')}</label>
                                    <input type="email" id="email" name="email" required className="w-full px-5 py-3 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-[#1B6AB3] focus:border-[#1B6AB3] outline-none text-gray-900" placeholder={t('contact.form.emailPlaceholder')} />
                                </div>
                                <div>
                                    <label htmlFor="service" className="block text-sm font-semibold text-gray-700 mb-2">{t('contact.form.service')}</label>
                                    <select id="service" name="service" className="w-full px-5 py-3 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-[#1B6AB3] focus:border-[#1B6AB3] outline-none text-gray-900 bg-white">
                                        <option>Staff Augmentation</option>
                                        <option>{t('services.delivery.badge')}</option>
                                        <option>{t('services.consulting.badge')}</option>
                                        <option>{t('nav.training')}</option>
                                        <option>{t('contact.form.other')}</option>
                                    </select>
                                </div>
                                <div>
                                    <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">{t('contact.form.message')}</label>
                                    <textarea id="message" name="message" rows={4} required className="w-full px-5 py-3 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-[#1B6AB3] focus:border-[#1B6AB3] outline-none text-gray-900 resize-none" placeholder={t('contact.form.messagePlaceholder')}></textarea>
                                </div>
                                <button type="submit" disabled={sending} className="w-full bg-[#1B6AB3] text-white px-6 py-4 rounded-2xl font-bold hover:bg-[#145A96] transition-colors duration-200 shadow-md shadow-[#1B6AB3]/20 text-lg flex items-center justify-center gap-2 disabled:opacity-60">
                                    {sending ? (
                                        <span className="flex items-center gap-2">
                                            <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
                                            {t('contact.form.sending')}
                                        </span>
                                    ) : (
                                        <><Send className="w-5 h-5" /> {t('contact.form.submit')}</>
                                    )}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
