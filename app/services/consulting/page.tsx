
"use client";

import Link from "next/link";
import Image from "next/image";
import { CheckCircle, Eye, Lightbulb, Map, Target } from 'lucide-react';
import { Button } from "@/components/ui/Button";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Card, CardHeader, CardBody, CardFooter } from "@/components/ui/Card";

export default function Consulting() {
    return (
        <div className="bg-white min-h-screen">

            {/* 🚀 HERO SECTION */}
            <section className="relative w-full h-[60vh] flex items-center bg-teal-900 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop"
                        alt="Consulting Meeting"
                        fill
                        className="object-cover opacity-30 mix-blend-multiply"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-teal-900 via-teal-900/60 to-transparent"></div>
                </div>

                <div className="container relative z-10 px-6 mx-auto grid lg:grid-cols-2 gap-12 items-center">
                    <div className="animate-fade-in-up">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 text-teal-100 rounded-full text-sm font-bold mb-6 backdrop-blur-md border border-white/20">
                            <Lightbulb className="w-4 h-4" /> Strategic Advisory
                        </div>
                        <h1 className="text-4xl lg:text-6xl font-extrabold text-white mb-6 leading-tight">
                            Future-Proof Your <br /> Technology.
                        </h1>
                        <p className="text-xl text-teal-100 mb-8 max-w-lg leading-relaxed font-light">
                            We align your IT strategy with your business goals.
                            Cloud Transformation, Data Architecture, and Cybersecurity Audits.
                        </p>
                        <div className="flex gap-4">
                            <Link href="/contact">
                                <Button size="xl" className="bg-white text-teal-900 hover:bg-teal-50 font-bold border-none shadow-lg">
                                    Book an Audit
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* 🧭 SERVICES GRID */}
            <Section variant="light" className="py-24">
                <SectionHeader
                    title="Digital Transformation Services"
                    subtitle="Expert guidance for complex technical challenges."
                />

                <div className="grid md:grid-cols-3 gap-8">
                    <Card className="hover:shadow-xl transition-all h-full group border-t-4 border-teal-500">
                        <CardHeader icon={<Target className="w-6 h-6 text-teal-600" />} title="IT Strategy & Roadmap" />
                        <CardBody>
                            <p className="text-gray-500 text-sm mb-4">We assess your current infrastructure and design a 3-5 year technology roadmap that supports scalable growth.</p>
                            <ul className="space-y-2 text-sm text-gray-700">
                                <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-teal-500" /> Current State Analysis</li>
                                <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-teal-500" /> Vendor Selection</li>
                            </ul>
                        </CardBody>
                    </Card>

                    <Card className="hover:shadow-xl transition-all h-full group border-t-4 border-blue-500">
                        <CardHeader icon={<Map className="w-6 h-6 text-blue-600" />} title="Cloud Migration" />
                        <CardBody>
                            <p className="text-gray-500 text-sm mb-4">Move from on-premise to AWS, Azure, or Google Cloud securely. Optimize costs (FinOps) and improve resilience.</p>
                            <ul className="space-y-2 text-sm text-gray-700">
                                <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-blue-500" /> Lift & Shift</li>
                                <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-blue-500" /> Cloud-Native Refactoring</li>
                            </ul>
                        </CardBody>
                    </Card>

                    <Card className="hover:shadow-xl transition-all h-full group border-t-4 border-red-500">
                        <CardHeader icon={<Eye className="w-6 h-6 text-red-600" />} title="Security & Compliance" />
                        <CardBody>
                            <p className="text-gray-500 text-sm mb-4">Identify vulnerabilities before hackers do. We conduct penetration testing and ensure GDPR/ISO compliance.</p>
                            <ul className="space-y-2 text-sm text-gray-700">
                                <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-red-500" /> Pentesting</li>
                                <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-red-500" /> Disaster Recovery Plan</li>
                            </ul>
                        </CardBody>
                    </Card>
                </div>
            </Section>

            {/* 📣 CTA */}
            <section className="py-24 bg-teal-900 text-center text-white">
                <div className="container mx-auto px-6 max-w-2xl">
                    <h2 className="text-3xl font-bold mb-6">Need an external perspective?</h2>
                    <p className="text-teal-200 mb-8 text-lg">
                        Our consultants have 10+ years of experience in high-stakes environments.
                    </p>
                    <Link href="/contact">
                        <Button size="xl" className="bg-white text-teal-900 hover:bg-teal-50 shadow-xl border-none">
                            Talk to a Consultant
                        </Button>
                    </Link>
                </div>
            </section>

        </div>
    );
}
