
"use client";

import Link from "next/link";
import Image from "next/image";
import { CheckCircle, Clock, Code, LayoutGrid, Server, ShieldCheck, Zap } from 'lucide-react';
import { Button } from "@/components/ui/Button";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Card, CardHeader, CardBody, CardFooter } from "@/components/ui/Card";

export default function Outsourcing() {
    return (
        <div className="bg-white min-h-screen">

            {/* 🚀 HERO SECTION */}
            <section className="relative w-full h-[60vh] flex items-center bg-gray-900 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?q=80&w=2069&auto=format&fit=crop"
                        alt="Outsourcing Team"
                        fill
                        className="object-cover opacity-25"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-purple-900/60 to-transparent"></div>
                </div>

                <div className="container relative z-10 px-6 mx-auto grid lg:grid-cols-2 gap-12 items-center">
                    <div className="animate-fade-in-up">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-purple-500/20 text-purple-200 rounded-full text-sm font-bold mb-6 backdrop-blur-md border border-purple-500/30">
                            <LayoutGrid className="w-4 h-4" /> Managed Delivery
                        </div>
                        <h1 className="text-4xl lg:text-6xl font-extrabold text-white mb-6 leading-tight">
                            You Have The Vision. <br /> We Build The Product.
                        </h1>
                        <p className="text-xl text-gray-300 mb-8 max-w-lg leading-relaxed font-light">
                            Partner with a team that turns ideas into enterprise-grade software.
                            Full-cycle development from MVP to Scale with Agile governance.
                        </p>
                        <div className="flex gap-4">
                            <Link href="/contact">
                                <Button size="xl" className="bg-purple-600 hover:bg-purple-700 text-white border-none shadow-lg">
                                    Launch Project
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* 🧩 METHODOLOGY */}
            <Section variant="light" className="py-24">
                <SectionHeader
                    title="How We Deliver Excellence"
                    subtitle="Our methodology ensures transparency, quality, and speed."
                />

                <div className="grid md:grid-cols-3 gap-8 text-center">
                    <div className="bg-white p-8 rounded-2xl shadow-sm hover:translate-y-1 transition-transform border border-gray-100">
                        <div className="w-16 h-16 mx-auto bg-purple-50 rounded-full flex items-center justify-center text-purple-600 mb-6">
                            <Zap className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-4">Agile / Scrum</h3>
                        <p className="text-gray-500 leading-relaxed text-sm">
                            We work in 2-week sprints with regular demos. You have full visibility into the backlog and progress via Jira.
                        </p>
                    </div>
                    <div className="bg-white p-8 rounded-2xl shadow-sm hover:translate-y-1 transition-transform border border-gray-100">
                        <div className="w-16 h-16 mx-auto bg-green-50 rounded-full flex items-center justify-center text-green-600 mb-6">
                            <ShieldCheck className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-4">Quality Assurance</h3>
                        <p className="text-gray-500 leading-relaxed text-sm">
                            Automated testing (CI/CD), code reviews, and dedicated QA engineers are standard in every project we deliver.
                        </p>
                    </div>
                    <div className="bg-white p-8 rounded-2xl shadow-sm hover:translate-y-1 transition-transform border border-gray-100">
                        <div className="w-16 h-16 mx-auto bg-blue-50 rounded-full flex items-center justify-center text-blue-600 mb-6">
                            <Server className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-4">Scalable Architecture</h3>
                        <p className="text-gray-500 leading-relaxed text-sm">
                            We build with the future in mind using Microservices, Serverless, and Cloud-Native patterns (AWS/Azure).
                        </p>
                    </div>
                </div>
            </Section>

            {/* 🏆 CASE STUDY TEASER */}
            <section className="py-24 bg-white relative overflow-hidden">
                <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
                    <div className="relative h-[500px] w-full rounded-2xl overflow-hidden shadow-2xl">
                        <Image
                            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop"
                            alt="Dashboard project"
                            fill
                            className="object-cover"
                        />
                    </div>
                    <div>
                        <h2 className="text-sm font-bold text-purple-600 uppercase tracking-widest mb-2">Success Story</h2>
                        <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900 mb-6">Building a Fintech Platform for West Africa</h2>
                        <p className="text-gray-600 mb-6 text-lg">
                            We helped a startup in Abidjan build a secure mobile payment wallet in just 4 months.
                        </p>
                        <ul className="space-y-4 mb-8">
                            <div className="flex justify-between border-b border-gray-100 pb-2">
                                <span className="text-gray-500 font-medium">Industry</span>
                                <span className="text-gray-900 font-bold">Fintech</span>
                            </div>
                            <div className="flex justify-between border-b border-gray-100 pb-2">
                                <span className="text-gray-500 font-medium">Timeline</span>
                                <span className="text-gray-900 font-bold">16 Weeks (MVP)</span>
                            </div>
                            <div className="flex justify-between border-b border-gray-100 pb-2">
                                <span className="text-gray-500 font-medium">Team Size</span>
                                <span className="text-gray-900 font-bold">4 Engineers + 1 PM</span>
                            </div>
                        </ul>
                        <Link href="/contact">
                            <Button variant="outline" className="border-purple-600 text-purple-600 hover:bg-purple-50">
                                Read Case Study
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* 📣 CTA */}
            <section className="py-24 bg-purple-900 text-center text-white">
                <div className="container mx-auto px-6 max-w-2xl">
                    <h2 className="text-3xl font-bold mb-6">Got an idea? Let's build it.</h2>
                    <p className="text-purple-200 mb-8 text-lg">
                        We offer free technical scoping sessions to help you validate your architecture and budget.
                    </p>
                    <Link href="/contact">
                        <Button size="xl" className="bg-white text-purple-900 hover:bg-purple-50 shadow-xl border-none">
                            Estimate My Project
                        </Button>
                    </Link>
                </div>
            </section>

        </div>
    );
}
