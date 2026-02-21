"use client";

import { useState, useRef } from "react";
import { Shield, Cloud, Cpu, ArrowRight, AlertCircle, CheckCircle, Share2, Rocket, Users, Zap } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useTranslation } from "@/lib/i18n";
import { useRevealUp, useRevealStagger, useRevealScale } from "@/hooks/useScrollReveal";

type FormData = { fullName: string; email: string; phone: string; country: string; linkedin: string; track: string; experience: string; availability: string; engagement: string; languages: string[]; cvLink: string; projects: string; certifications: string; rate: string };

export default function CareersPage() {
    const { t } = useTranslation();
    const formRef = useRef<HTMLFormElement>(null);
    const [formData, setFormData] = useState<FormData>({ fullName: '', email: '', phone: '', country: '', linkedin: '', track: '', experience: '', availability: '', engagement: '', languages: [], cvLink: '', projects: '', certifications: '', rate: '' });
    const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
    const [submitted, setSubmitted] = useState(false);
    const [copied, setCopied] = useState(false);

    const hero = useRevealUp();
    const why = useRevealStagger();
    const tracks = useRevealStagger();
    const process = useRevealUp();
    const form = useRevealUp();
    const referral = useRevealScale();

    const onChange = (field: keyof FormData, val: string | string[]) => { setFormData(p => ({ ...p, [field]: val })); setErrors(p => ({ ...p, [field]: undefined })); };
    const toggleLang = (l: string) => { setFormData(p => ({ ...p, languages: p.languages.includes(l) ? p.languages.filter(x => x !== l) : [...p.languages, l] })); };

    const validate = () => {
        const e: Partial<Record<keyof FormData, string>> = {};
        if (!formData.fullName) e.fullName = t('careers.form.error.fullName');
        if (!formData.email) e.email = t('careers.form.error.email');
        if (!formData.country) e.country = t('careers.form.error.country');
        if (!formData.linkedin) e.linkedin = t('careers.form.error.linkedin');
        if (!formData.track) e.track = t('careers.form.error.track');
        if (!formData.experience) e.experience = t('careers.form.error.experience');
        if (!formData.availability) e.availability = t('careers.form.error.availability');
        if (!formData.engagement) e.engagement = t('careers.form.error.engagement');
        if (formData.languages.length === 0) e.languages = t('careers.form.error.languages');
        if (!formData.cvLink) e.cvLink = t('careers.form.error.cvLink');
        if (!formData.projects) e.projects = t('careers.form.error.projects');
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); if (validate()) setSubmitted(true); };
    const selectTrack = (track: string) => { onChange('track', track); formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }); };

    const inputCls = "w-full px-5 py-3 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-[#1B6AB3] focus:border-[#1B6AB3] outline-none text-gray-900 bg-white transition-colors";
    const labelCls = "block text-sm font-semibold text-gray-700 mb-2";
    const errorCls = "text-xs text-red-500 mt-1.5 flex items-center gap-1";

    const trackCards = [
        { key: 'cybersecurity', icon: <Shield className="w-7 h-7" />, color: '#1B6AB3', bg: '#E8F1FA', titleKey: 'careers.track1.title', descKey: 'careers.track1.desc', focuses: ['SIEM / SOC', 'Pentesting', 'GRC / ISO 27001', 'Cloud Security'] },
        { key: 'cloud', icon: <Cloud className="w-7 h-7" />, color: '#E8841A', bg: '#FDF0E2', titleKey: 'careers.track2.title', descKey: 'careers.track2.desc', focuses: ['AWS / Azure / GCP', 'Kubernetes', 'IaC (Terraform)', 'FinOps'] },
        { key: 'digital', icon: <Cpu className="w-7 h-7" />, color: '#10B981', bg: '#ecfdf5', titleKey: 'careers.track3.title', descKey: 'careers.track3.desc', focuses: ['ERP / CRM', 'Data Strategy', 'Change Management', 'Process Automation'] },
    ];

    return (
        <div className="bg-white min-h-screen">
            {/* ═══════ HERO ═══════ */}
            <section className="relative min-h-[80vh] flex items-center overflow-hidden bg-[#0c1f36]">
                <div className="absolute inset-0 z-[1]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(27,106,179,0.06) 1px, transparent 0)', backgroundSize: '48px 48px' }}></div>
                <div className="absolute top-1/3 -left-40 w-[500px] h-[500px] bg-[#1B6AB3]/10 rounded-full blur-[100px]"></div>
                <div className="absolute bottom-1/4 -right-40 w-[500px] h-[500px] bg-[#E8841A]/8 rounded-full blur-[100px]"></div>

                <div ref={hero.ref} className={`container relative z-10 mx-auto px-6 pt-32 pb-20 text-center max-w-4xl ${hero.className}`}>
                    <div className="inline-flex items-center px-4 py-2 mb-8 text-sm font-semibold text-[#4A9FE5] bg-white/[0.04] rounded-full border border-[#1B6AB3]/20">
                        <Rocket className="w-4 h-4 mr-2" /> {t('careers.badge')}
                    </div>
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-8 leading-[1.08] tracking-tight whitespace-pre-line">{t('careers.hero.title')}</h1>
                    <p className="text-lg md:text-xl text-gray-300/70 mb-6 leading-relaxed max-w-2xl mx-auto">{t('careers.hero.subtitle')}</p>
                    <div className="flex flex-wrap justify-center gap-3 mb-10">
                        {['careers.chip1', 'careers.chip2', 'careers.chip3'].map(k => (
                            <span key={k} className="px-4 py-2 bg-white/[0.04] rounded-full text-xs font-semibold text-[#4A9FE5] border border-[#1B6AB3]/20">{t(k)}</span>
                        ))}
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button onClick={() => formRef.current?.scrollIntoView({ behavior: 'smooth' })} className="px-8 py-4 bg-[#E8841A] hover:bg-[#CC7015] text-white font-bold rounded-2xl shadow-xl shadow-[#E8841A]/20 transition-colors">
                            {t('careers.hero.cta1')} <ArrowRight className="inline w-5 h-5 ml-2" />
                        </button>
                        <Button variant="outline" size="xl" className="rounded-2xl border-white/15 text-white hover:bg-white/10">{t('careers.hero.cta2')}</Button>
                    </div>
                </div>
            </section>

            {/* Banner */}
            <div className="bg-[#FDF0E2] border-b border-[#E8841A]/20">
                <div className="container mx-auto px-6 py-4 flex items-center gap-3 text-[#CC7015] text-sm"><AlertCircle className="w-5 h-5 flex-shrink-0" /><p>{t('careers.banner')}</p></div>
            </div>

            {/* ═══════ WHY JOIN ═══════ */}
            <section className="py-24 md:py-32 bg-[#f8fafb]">
                <div className="container mx-auto px-6 max-w-6xl">
                    <div className="text-center mb-16">
                        <p className="text-sm font-bold text-[#1B6AB3] uppercase tracking-[0.2em] mb-4">{t('careers.why.label')}</p>
                        <h2 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight">{t('careers.why.title')}</h2>
                    </div>
                    <div ref={why.ref} className={`grid md:grid-cols-3 gap-8 ${why.className}`}>
                        {[
                            { icon: <Zap className="w-7 h-7" />, titleKey: 'careers.why.card1.title', descKey: 'careers.why.card1.desc', color: '#1B6AB3', bg: '#E8F1FA' },
                            { icon: <Users className="w-7 h-7" />, titleKey: 'careers.why.card2.title', descKey: 'careers.why.card2.desc', color: '#E8841A', bg: '#FDF0E2' },
                            { icon: <Rocket className="w-7 h-7" />, titleKey: 'careers.why.card3.title', descKey: 'careers.why.card3.desc', color: '#10B981', bg: '#ecfdf5' },
                        ].map(c => (
                            <div key={c.titleKey} className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100/60 group text-center">
                                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-6 transition-colors duration-300" style={{ backgroundColor: c.bg, color: c.color }}>{c.icon}</div>
                                <h3 className="text-lg font-bold text-gray-900 mb-3">{t(c.titleKey)}</h3>
                                <p className="text-sm text-gray-500 leading-relaxed">{t(c.descKey)}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════ TRACKS ═══════ */}
            <section className="py-24 md:py-32 bg-white">
                <div className="container mx-auto px-6 max-w-6xl">
                    <div className="text-center mb-16">
                        <p className="text-sm font-bold text-[#1B6AB3] uppercase tracking-[0.2em] mb-4">{t('careers.tracks.label')}</p>
                        <h2 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight mb-4">{t('careers.tracks.title')}</h2>
                        <p className="text-gray-500 text-lg">{t('careers.tracks.subtitle')}</p>
                    </div>
                    <div ref={tracks.ref} className={`grid md:grid-cols-3 gap-8 ${tracks.className}`}>
                        {trackCards.map(tc => {
                            const active = formData.track === tc.key;
                            return (
                                <div key={tc.key} className={`bg-white rounded-3xl p-8 border-2 transition-all duration-300 cursor-pointer ${active ? 'shadow-xl' : 'shadow-sm hover:shadow-lg'}`} style={{ borderColor: active ? tc.color : '#f3f4f6' }} onClick={() => selectTrack(tc.key)}>
                                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-colors" style={{ backgroundColor: active ? tc.color : tc.bg, color: active ? '#fff' : tc.color }}>{tc.icon}</div>
                                    <h3 className="text-lg font-bold text-gray-900 mb-3">{t(tc.titleKey)}</h3>
                                    <p className="text-sm text-gray-500 mb-5">{t(tc.descKey)}</p>
                                    <div className="space-y-2 mb-6">
                                        {tc.focuses.map(f => <div key={f} className="text-xs text-gray-500 flex items-center gap-2"><div className="w-1 h-1 rounded-full" style={{ backgroundColor: tc.color }}></div>{f}</div>)}
                                    </div>
                                    <button className="text-sm font-bold transition-colors" style={{ color: tc.color }}>{t('careers.tracks.apply')}</button>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ═══════ PROCESS ═══════ */}
            <section className="py-24 md:py-32 bg-[#f8fafb]">
                <div ref={process.ref} className={`container mx-auto px-6 max-w-3xl ${process.className}`}>
                    <div className="text-center mb-16">
                        <p className="text-sm font-bold text-[#1B6AB3] uppercase tracking-[0.2em] mb-4">{t('careers.process.label')}</p>
                        <h2 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight">{t('careers.process.title')}</h2>
                    </div>
                    <div className="space-y-0">
                        {[
                            { num: '01', titleKey: 'careers.step1.title', descKey: 'careers.step1.desc' },
                            { num: '02', titleKey: 'careers.step2.title', descKey: 'careers.step2.desc' },
                            { num: '03', titleKey: 'careers.step3.title', descKey: 'careers.step3.desc' },
                        ].map((s, i) => (
                            <div key={s.num} className="flex gap-6">
                                <div className="flex flex-col items-center">
                                    <div className="w-12 h-12 bg-[#1B6AB3] text-white rounded-2xl flex items-center justify-center font-bold text-sm">{s.num}</div>
                                    {i < 2 && <div className="w-px flex-1 bg-[#1B6AB3]/20 my-2"></div>}
                                </div>
                                <div className="pb-10">
                                    <h3 className="text-lg font-bold text-gray-900 mb-2">{t(s.titleKey)}</h3>
                                    <p className="text-sm text-gray-500">{t(s.descKey)}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <p className="text-xs text-gray-400 text-center mt-6">{t('careers.process.note')}</p>
                </div>
            </section>

            {/* ═══════ FORM ═══════ */}
            <section className="py-24 md:py-32 bg-white">
                <div ref={form.ref} className={`container mx-auto px-6 max-w-2xl ${form.className}`}>
                    <div className="text-center mb-12">
                        <p className="text-sm font-bold text-[#1B6AB3] uppercase tracking-[0.2em] mb-4">{t('careers.form.label')}</p>
                        <h2 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight mb-4">{t('careers.form.title')}</h2>
                        <p className="text-gray-500">{t('careers.form.subtitle')}</p>
                    </div>

                    {submitted ? (
                        <div className="text-center py-16 bg-[#f8fafb] rounded-3xl border border-gray-100/60">
                            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6"><CheckCircle className="w-8 h-8" /></div>
                            <h3 className="text-2xl font-black text-gray-900 mb-2 tracking-tight">{t('careers.form.success.title')}</h3>
                            <p className="text-gray-500 mb-2">{t('careers.form.success.desc')}</p>
                            <p className="text-sm text-gray-400">{t('careers.form.success.note')}</p>
                        </div>
                    ) : (
                        <form ref={formRef} onSubmit={handleSubmit} className="space-y-6 bg-white p-8 md:p-10 rounded-3xl shadow-lg border border-gray-100/60">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div><label className={labelCls}>{t('careers.form.fullName')}</label><input className={inputCls} value={formData.fullName} onChange={e => onChange('fullName', e.target.value)} />{errors.fullName && <p className={errorCls}><AlertCircle className="w-3 h-3" />{errors.fullName}</p>}</div>
                                <div><label className={labelCls}>{t('careers.form.email')}</label><input type="email" className={inputCls} value={formData.email} onChange={e => onChange('email', e.target.value)} />{errors.email && <p className={errorCls}><AlertCircle className="w-3 h-3" />{errors.email}</p>}</div>
                            </div>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div><label className={labelCls}>{t('careers.form.phone')} <span className="text-gray-400 font-normal">{t('careers.form.optional')}</span></label><input className={inputCls} value={formData.phone} onChange={e => onChange('phone', e.target.value)} /></div>
                                <div><label className={labelCls}>{t('careers.form.country')}</label><input className={inputCls} value={formData.country} onChange={e => onChange('country', e.target.value)} />{errors.country && <p className={errorCls}><AlertCircle className="w-3 h-3" />{errors.country}</p>}</div>
                            </div>
                            <div><label className={labelCls}>{t('careers.form.linkedin')}</label><input className={inputCls} value={formData.linkedin} onChange={e => onChange('linkedin', e.target.value)} placeholder="https://linkedin.com/in/..." />{errors.linkedin && <p className={errorCls}><AlertCircle className="w-3 h-3" />{errors.linkedin}</p>}</div>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div><label className={labelCls}>{t('careers.form.track')}</label><select className={inputCls} value={formData.track} onChange={e => onChange('track', e.target.value)}><option value="">{t('careers.form.selectTrack')}</option><option value="cybersecurity">{t('careers.track1.title')}</option><option value="cloud">{t('careers.track2.title')}</option><option value="digital">{t('careers.track3.title')}</option></select>{errors.track && <p className={errorCls}><AlertCircle className="w-3 h-3" />{errors.track}</p>}</div>
                                <div><label className={labelCls}>{t('careers.form.experience')}</label><input type="number" className={inputCls} value={formData.experience} onChange={e => onChange('experience', e.target.value)} min="0" />{errors.experience && <p className={errorCls}><AlertCircle className="w-3 h-3" />{errors.experience}</p>}</div>
                            </div>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div><label className={labelCls}>{t('careers.form.availability')}</label><select className={inputCls} value={formData.availability} onChange={e => onChange('availability', e.target.value)}><option value="">{t('careers.form.select')}</option><option value="immediately">{t('careers.form.immediately')}</option><option value="2weeks">{t('careers.form.2weeks')}</option><option value="1month">{t('careers.form.1month')}</option><option value="2months">{t('careers.form.2months')}</option></select>{errors.availability && <p className={errorCls}><AlertCircle className="w-3 h-3" />{errors.availability}</p>}</div>
                                <div><label className={labelCls}>{t('careers.form.engagement')}</label><select className={inputCls} value={formData.engagement} onChange={e => onChange('engagement', e.target.value)}><option value="">{t('careers.form.select')}</option><option value="freelance">{t('careers.form.freelance')}</option><option value="fulltime">{t('careers.form.fulltime')}</option><option value="contract">{t('careers.form.contract')}</option></select>{errors.engagement && <p className={errorCls}><AlertCircle className="w-3 h-3" />{errors.engagement}</p>}</div>
                            </div>
                            <div><label className={labelCls}>{t('careers.form.languages')}</label><div className="flex gap-3">{['EN', 'FR', 'AR'].map(l => (<button type="button" key={l} onClick={() => toggleLang(l)} className={`px-5 py-2.5 rounded-2xl text-sm font-bold border-2 transition-all ${formData.languages.includes(l) ? 'bg-[#1B6AB3] text-white border-[#1B6AB3]' : 'bg-white text-gray-700 border-gray-200 hover:border-[#1B6AB3]/30'}`}>{l}</button>))}</div>{errors.languages && <p className={errorCls}><AlertCircle className="w-3 h-3" />{errors.languages}</p>}</div>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div><label className={labelCls}>{t('careers.form.cvLink')}</label><input className={inputCls} value={formData.cvLink} onChange={e => onChange('cvLink', e.target.value)} />{errors.cvLink && <p className={errorCls}><AlertCircle className="w-3 h-3" />{errors.cvLink}</p>}</div>
                                <div><label className={labelCls}>{t('careers.form.rate')} <span className="text-gray-400 font-normal">{t('careers.form.optional')}</span></label><input className={inputCls} value={formData.rate} onChange={e => onChange('rate', e.target.value)} /></div>
                            </div>
                            <div><label className={labelCls}>{t('careers.form.projects')}</label><p className="text-xs text-gray-400 mb-2">{t('careers.form.projectsHelper')}</p><textarea className={`${inputCls} resize-none`} rows={4} value={formData.projects} onChange={e => onChange('projects', e.target.value)} />{errors.projects && <p className={errorCls}><AlertCircle className="w-3 h-3" />{errors.projects}</p>}</div>
                            <div><label className={labelCls}>{t('careers.form.certifications')} <span className="text-gray-400 font-normal">{t('careers.form.optional')}</span></label><input className={inputCls} value={formData.certifications} onChange={e => onChange('certifications', e.target.value)} /></div>
                            <p className="text-xs text-gray-400 leading-relaxed">{t('careers.form.privacy')}</p>
                            <button type="submit" className="w-full py-4 bg-[#1B6AB3] text-white font-bold text-lg rounded-2xl hover:bg-[#145A96] transition-colors shadow-md shadow-[#1B6AB3]/20">{t('careers.form.submit')}</button>
                        </form>
                    )}
                </div>
            </section>

            {/* ═══════ REFERRAL ═══════ */}
            <section className="py-16 bg-[#0c1f36] text-white text-center relative overflow-hidden">
                <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(27,106,179,0.08) 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
                <div ref={referral.ref} className={`container mx-auto px-6 max-w-2xl relative z-10 ${referral.className}`}>
                    <h2 className="text-2xl md:text-3xl font-black mb-4 tracking-tight">{t('careers.referral.title')}</h2>
                    <p className="text-gray-300/70 mb-8">{t('careers.referral.desc')}</p>
                    <button onClick={() => { navigator.clipboard.writeText(window.location.href); setCopied(true); setTimeout(() => setCopied(false), 2000); }} className="inline-flex items-center gap-2 px-6 py-3 bg-[#E8841A] hover:bg-[#CC7015] text-white font-bold rounded-2xl transition-colors shadow-md">
                        <Share2 className="w-4 h-4" /> {copied ? t('careers.referral.copied') : t('careers.referral.btn')}
                    </button>
                </div>
            </section>
        </div>
    );
}
