
"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle, Factory, ShieldCheck, Zap } from 'lucide-react';
import { Button } from "@/components/ui/Button";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Card, CardBody } from "@/components/ui/Card";

export default function Industries() {
    return (
        <div className="bg-white min-h-screen">

            {/* 🚀 HERO SECTION */}
            <section className="relative w-full h-[50vh] flex items-center bg-slate-900 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
                        alt="Industries"
                        fill
                        className="object-cover opacity-30"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/60 to-transparent"></div>
                </div>

                <div className="container relative z-10 px-6 mx-auto">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 text-slate-100 rounded-full text-sm font-bold mb-6 backdrop-blur-md border border-white/20">
                        <Factory className="w-4 h-4" /> Multi-Sector Expertise
                    </div>
                    <h1 className="text-4xl lg:text-6xl font-extrabold text-white mb-6 leading-tight">
                        Tailored Solutions for <br /> Every Industry.
                    </h1>
                </div>
            </section>

            {/* 🏭 INDUSTRIES GRID */}
            <Section variant="light" className="py-24">
                <div className="grid md:grid-cols-2 gap-12">

                    <div className="flex gap-6 group">
                        <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 flex-shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                            <Zap className="w-8 h-8" />
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-3">Fintech & Banking</h3>
                            <p className="text-gray-600 mb-4">Secure payment gateways, core banking integrations for West African banks, and mobile wallets.</p>
                            <ul className="space-y-2 text-sm text-gray-500">
                                <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-blue-500" /> PCI-DSS Compliance</li>
                                <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-blue-500" /> High-Frequency Trading</li>
                            </ul>
                        </div>
                    </div>

                    <div className="flex gap-6 group">
                        <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center text-green-600 flex-shrink-0 group-hover:bg-green-600 group-hover:text-white transition-colors">
                            <Factory className="w-8 h-8" />
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-3">Telecom</h3>
                            <p className="text-gray-600 mb-4">Self-care apps, USSD gateways, and high-load backend systems handling millions of requests.</p>
                            <ul className="space-y-2 text-sm text-gray-500">
                                <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-green-500" /> USSD/SMS Integration</li>
                                <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-green-500" /> Subscriber Management</li>
                            </ul>
                        </div>
                    </div>

                    <div className="flex gap-6 group">
                        <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center text-purple-600 flex-shrink-0 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                            <ShieldCheck className="w-8 h-8" />
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-3">Insurance (InsurTech)</h3>
                            <p className="text-gray-600 mb-4">Digitizing claims processing, customer portals, and AI-driven risk assessment models.</p>
                            <ul className="space-y-2 text-sm text-gray-500">
                                <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-purple-500" /> Automated Claims</li>
                                <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-purple-500" /> Legacy Modernization</li>
                            </ul>
                        </div>
                    </div>

                    <div className="flex gap-6 group">
                        <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center text-orange-600 flex-shrink-0 group-hover:bg-orange-600 group-hover:text-white transition-colors">
                            <Factory className="w-8 h-8" />
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-3">Logistics & Supply Chain</h3>
                            <p className="text-gray-600 mb-4">Fleet tracking dashboards, inventory management systems, and last-mile delivery apps.</p>
                            <ul className="space-y-2 text-sm text-gray-500">
                                <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-orange-500" /> Real-time Tracking</li>
                                <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-orange-500" /> Route Optimization</li>
                            </ul>
                        </div>
                    </div>

                </div>
            </Section>

            {/* 📣 CTA */}
            <section className="py-24 bg-gray-50 text-center">
                <div className="container mx-auto px-6 max-w-2xl">
                    <h2 className="text-3xl font-bold text-gray-900 mb-6">Don't see your industry?</h2>
                    <p className="text-gray-600 mb-8">
                        Our engineers have diverse backgrounds. Let's discuss your specific domain challenges.
                    </p>
                    <Link href="/contact">
                        <Button size="xl" className="shadow-xl">
                            Contact Us
                        </Button>
                    </Link>
                </div>
            </section>

        </div>
    );
}
