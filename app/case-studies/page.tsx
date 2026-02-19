
"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BarChart, BookOpen, Layers } from 'lucide-react';
import { Button } from "@/components/ui/Button";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Card, CardBody } from "@/components/ui/Card";

export default function CaseStudies() {
    return (
        <div className="bg-white min-h-screen">

            {/* 🚀 HERO SECTION */}
            <section className="relative w-full h-[50vh] flex items-center bg-gray-900 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop"
                        alt="Case Studies"
                        fill
                        className="object-cover opacity-30"
                        priority
                        suppressHydrationWarning
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/60 to-transparent"></div>
                </div>

                <div className="container relative z-10 px-6 mx-auto">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 text-gray-100 rounded-full text-sm font-bold mb-6 backdrop-blur-md border border-white/20">
                        <BookOpen className="w-4 h-4" /> Success Stories
                    </div>
                    <h1 className="text-4xl lg:text-6xl font-extrabold text-white mb-6 leading-tight">
                        Proven Impact <br /> Across Africa.
                    </h1>
                </div>
            </section>

            {/* 🏭 CASE STUDIES GRID */}
            <Section variant="white" className="py-24">
                <div className="grid md:grid-cols-2 gap-12">

                    <div className="group cursor-pointer">
                        <div className="relative h-64 w-full rounded-2xl overflow-hidden mb-6 shadow-md group-hover:shadow-xl transition-all">
                            <Image
                                src="https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1470&auto=format&fit=crop"
                                alt="Fintech App"
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-gray-900 uppercase tracking-wider">
                                Fintech
                            </div>
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">Mobile Wallet for DRC</h3>
                        <p className="text-gray-600 mb-4 line-clamp-3">
                            Developed a secure, scalable mobile money application serving 500k+ users. Integrated with local telcos and banking networks.
                        </p>
                        <div className="flex items-center text-blue-600 font-bold text-sm gap-2">
                            Read Case Study <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </div>
                    </div>

                    <div className="group cursor-pointer">
                        <div className="relative h-64 w-full rounded-2xl overflow-hidden mb-6 shadow-md group-hover:shadow-xl transition-all">
                            <Image
                                src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1470&auto=format&fit=crop"
                                alt="HR Dashboard"
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-gray-900 uppercase tracking-wider">
                                SaaS / HR
                            </div>
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">HR Management Platform</h3>
                        <p className="text-gray-600 mb-4 line-clamp-3">
                            Built a comprehensive SaaS for payroll and employee management adapted to OHADA accounting standards.
                        </p>
                        <div className="flex items-center text-blue-600 font-bold text-sm gap-2">
                            Read Case Study <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </div>
                    </div>

                    <div className="group cursor-pointer">
                        <div className="relative h-64 w-full rounded-2xl overflow-hidden mb-6 shadow-md group-hover:shadow-xl transition-all">
                            <Image
                                src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop"
                                alt="E-commerce"
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-gray-900 uppercase tracking-wider">
                                E-commerce
                            </div>
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">B2B Marketplace</h3>
                        <p className="text-gray-600 mb-4 line-clamp-3">
                            A digital platform connecting wholesalers and retailers in Ivory Coast, optimizing supply chain visibility.
                        </p>
                        <div className="flex items-center text-blue-600 font-bold text-sm gap-2">
                            Read Case Study <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </div>
                    </div>

                    <div className="group cursor-pointer">
                        <div className="relative h-64 w-full rounded-2xl overflow-hidden mb-6 shadow-md group-hover:shadow-xl transition-all">
                            <Image
                                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop"
                                alt="Factory IoT"
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-gray-900 uppercase tracking-wider">
                                Industry 4.0
                            </div>
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">IoT Monitoring System</h3>
                        <p className="text-gray-600 mb-4 line-clamp-3">
                            Real-time monitoring of factory equipment using IoT sensors and a centralized React dashboard.
                        </p>
                        <div className="flex items-center text-blue-600 font-bold text-sm gap-2">
                            Read Case Study <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </div>
                    </div>

                </div>
            </Section>

            {/* 📣 CTA */}
            <section className="py-24 bg-gray-900 text-center text-white">
                <div className="container mx-auto px-6 max-w-2xl">
                    <h2 className="text-3xl font-bold mb-6">Be our next success story.</h2>
                    <Link href="/contact">
                        <Button size="xl" className="shadow-xl bg-white text-gray-900 hover:bg-gray-100 border-none">
                            Start Project
                        </Button>
                    </Link>
                </div>
            </section>

        </div>
    );
}
