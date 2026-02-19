
"use client";

import Link from "next/link";
import Image from "next/image";
import { Award, BookOpen, GraduationCap, Users } from 'lucide-react';
import { Button } from "@/components/ui/Button";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Card, CardHeader, CardBody, CardFooter } from "@/components/ui/Card";

export default function Training() {
    return (
        <div className="bg-white min-h-screen">

            {/* 🚀 HERO SECTION */}
            <section className="relative w-full h-[60vh] flex items-center bg-blue-900 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop"
                        alt="Training Classroom"
                        fill
                        className="object-cover opacity-30 mix-blend-multiply"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-900 via-blue-900/60 to-transparent"></div>
                </div>

                <div className="container relative z-10 px-6 mx-auto grid lg:grid-cols-2 gap-12 items-center">
                    <div className="animate-fade-in-up">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 text-blue-100 rounded-full text-sm font-bold mb-6 backdrop-blur-md border border-white/20">
                            <GraduationCap className="w-4 h-4" /> Tech Academy
                        </div>
                        <h1 className="text-4xl lg:text-6xl font-extrabold text-white mb-6 leading-tight">
                            Upskill Your Team <br /> For The Future.
                        </h1>
                        <p className="text-xl text-blue-100 mb-8 max-w-lg leading-relaxed font-light">
                            Practical, hands-on training in Data Science, React, DevOps, and more.
                            Customized for corporate teams or ambitious individuals.
                        </p>
                        <div className="flex gap-4">
                            <Link href="/contact">
                                <Button size="xl" className="bg-white text-blue-900 hover:bg-blue-50 font-bold border-none shadow-lg">
                                    Get Training Outline
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* 🎓 COURSES GRID */}
            <Section variant="light" className="py-24">
                <SectionHeader
                    title="Popular Tracks"
                    subtitle="Designed by industry veterans."
                />

                <div className="grid md:grid-cols-3 gap-8">
                    <Card className="hover:shadow-xl transition-all h-full group border-l-4 border-yellow-500">
                        <CardHeader icon={<Award className="w-6 h-6 text-yellow-500" />} title="Data Science Bootcamp" />
                        <CardBody>
                            <p className="text-gray-500 text-sm mb-4">Master Python, Pandas, Scikit-Learn, and Deep Learning basics in 12 weeks.</p>
                            <div className="flex gap-2 text-xs font-bold text-gray-500 uppercase tracking-widest">
                                <span>Part-time</span> • <span>Remote</span>
                            </div>
                        </CardBody>
                    </Card>

                    <Card className="hover:shadow-xl transition-all h-full group border-l-4 border-cyan-500">
                        <CardHeader icon={<BookOpen className="w-6 h-6 text-cyan-500" />} title="Fullstack JS (React/Node)" />
                        <CardBody>
                            <p className="text-gray-500 text-sm mb-4">Build scalable web apps from scratch. Hooks, Context API, Express, MongoDB.</p>
                            <div className="flex gap-2 text-xs font-bold text-gray-500 uppercase tracking-widest">
                                <span>Intensive</span> • <span>On-site</span>
                            </div>
                        </CardBody>
                    </Card>

                    <Card className="hover:shadow-xl transition-all h-full group border-l-4 border-orange-500">
                        <CardHeader icon={<Users className="w-6 h-6 text-orange-500" />} title="Corporate Upskilling" />
                        <CardBody>
                            <p className="text-gray-500 text-sm mb-4">Tailored workshops for your engineering team. Clean Code, TDD, Agile practices.</p>
                            <div className="flex gap-2 text-xs font-bold text-gray-500 uppercase tracking-widest">
                                <span>Custom</span> • <span>Hybrid</span>
                            </div>
                        </CardBody>
                    </Card>
                </div>
            </Section>

            {/* 📣 CTA */}
            <section className="py-24 bg-blue-900 text-center text-white">
                <div className="container mx-auto px-6 max-w-2xl">
                    <h2 className="text-3xl font-bold mb-6">Invest in knowledge.</h2>
                    <p className="text-blue-200 mb-8 text-lg">
                        Download our updated 2026 catalog.
                    </p>
                    <Link href="/contact">
                        <Button size="xl" className="bg-white text-blue-900 hover:bg-blue-50 shadow-xl border-none">
                            Download Catalog
                        </Button>
                    </Link>
                </div>
            </section>

        </div>
    );
}
