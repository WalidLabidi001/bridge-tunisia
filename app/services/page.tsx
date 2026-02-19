
"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle, Code, Cpu, Globe, Users, Zap, Briefcase, ChevronRight, ShieldCheck, MapPin, Clock, Server } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Card, CardHeader, CardBody, CardFooter } from "@/components/ui/Card";

export default function ServicesPage() {
    return (
        <div className="flex flex-col min-h-screen bg-gray-50">

            {/* 🚀 HERO SECTION */}
            <section className="relative w-full h-[60vh] flex items-center justify-center overflow-hidden bg-slate-900">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=2070&auto=format&fit=crop"
                        alt="Services Background"
                        fill
                        className="object-cover opacity-20"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent"></div>
                </div>

                <div className="container relative z-10 px-6 mx-auto text-center pt-20">
                    <h1 className="text-4xl lg:text-6xl font-extrabold tracking-tight text-white mb-6 animate-fade-in-up">
                        Technology Solutions <br /> Built for Impact
                    </h1>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-10 font-light">
                        We provide scalable, flexible, and high-performance IT services to help African enterprises accelerate their digital roadmap.
                    </p>
                </div>
            </section>

            {/* 💎 SERVICE DETAILS */}
            <Section variant="white" className="py-20 -mt-20 relative z-20 container mx-auto rounded-3xl shadow-xl">

                {/* STAFF AUGMENTATION */}
                <div className="grid md:grid-cols-2 gap-12 items-center mb-24 last:mb-0">
                    <div className="order-2 md:order-1 relative h-[400px] rounded-2xl overflow-hidden shadow-lg group">
                        <Image
                            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop"
                            alt="Staff Augmentation"
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                    </div>
                    <div className="order-1 md:order-2">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-sm font-bold mb-4">
                            <Users className="w-4 h-4" /> Staff Augmentation
                        </div>
                        <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">Scale Your Team Instantly</h2>
                        <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                            Need senior developers yesterday? We provide vetted, English/French-speaking engineers who integrate seamlessly into your existing workflows. Focus on building product, we handle the HR.
                        </p>
                        <ul className="space-y-3 mb-8">
                            <li className="flex gap-3 text-gray-700 font-medium"><CheckCircle className="text-green-500 w-5 h-5 flex-shrink-0" /> Top 5% Talent from Tunisia's Best Schools</li>
                            <li className="flex gap-3 text-gray-700 font-medium"><CheckCircle className="text-green-500 w-5 h-5 flex-shrink-0" /> Timezone Aligned (GMT+1)</li>
                            <li className="flex gap-3 text-gray-700 font-medium"><CheckCircle className="text-green-500 w-5 h-5 flex-shrink-0" /> Risk-Free Trial Period (2 Weeks)</li>
                        </ul>
                        <Link href="/services/staff-augmentation">
                            <Button variant="primary">View Profiles <ArrowRight className="ml-2 w-4 h-4" /></Button>
                        </Link>
                    </div>
                </div>

                {/* OUTSOURCING */}
                <div className="grid md:grid-cols-2 gap-12 items-center mb-24 last:mb-0">
                    <div className="order-1">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-purple-50 text-purple-700 rounded-full text-sm font-bold mb-4">
                            <Briefcase className="w-4 h-4" /> Managed Delivery
                        </div>
                        <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">End-to-End Product Development</h2>
                        <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                            From MVP to Enterprise Scale. We take full ownership of the development lifecycle, ensuring code quality, security, and on-time delivery using Agile methodologies.
                        </p>
                        <ul className="space-y-3 mb-8">
                            <li className="flex gap-3 text-gray-700 font-medium"><CheckCircle className="text-purple-500 w-5 h-5 flex-shrink-0" /> Mobile & Web App Development</li>
                            <li className="flex gap-3 text-gray-700 font-medium"><CheckCircle className="text-purple-500 w-5 h-5 flex-shrink-0" /> QA & Automated Testing</li>
                            <li className="flex gap-3 text-gray-700 font-medium"><CheckCircle className="text-purple-500 w-5 h-5 flex-shrink-0" /> CI/CD Pipeline Implementation</li>
                        </ul>
                        <Link href="/services/outsourcing">
                            <Button className="bg-purple-600 hover:bg-purple-700 text-white">See Case Studies <ArrowRight className="ml-2 w-4 h-4" /></Button>
                        </Link>
                    </div>
                    <div className="order-2 relative h-[400px] rounded-2xl overflow-hidden shadow-lg group">
                        <Image
                            src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2032&auto=format&fit=crop"
                            alt="Managed Delivery"
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                    </div>
                </div>

                {/* CONSULTING */}
                <div className="grid md:grid-cols-2 gap-12 items-center mb-24 last:mb-0">
                    <div className="order-2 md:order-1 relative h-[400px] rounded-2xl overflow-hidden shadow-lg group">
                        <Image
                            src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070&auto=format&fit=crop"
                            alt="Strategic Consulting"
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                    </div>
                    <div className="order-1 md:order-2">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-teal-50 text-teal-700 rounded-full text-sm font-bold mb-4">
                            <Zap className="w-4 h-4" /> Strategic Consulting
                        </div>
                        <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">Navigate Digital Transformation</h2>
                        <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                            Don't let legacy systems hold you back. Our architects and consultants help you migrate to the cloud, optimize your data strategy, and secure your infrastructure.
                        </p>
                        <div className="grid grid-cols-2 gap-4 mb-8">
                            <div className="p-4 bg-gray-50 rounded-lg border border-gray-100"><Server className="w-6 h-6 text-teal-600 mb-2" /><div className="font-bold text-gray-900">Cloud Migration</div></div>
                            <div className="p-4 bg-gray-50 rounded-lg border border-gray-100"><ShieldCheck className="w-6 h-6 text-teal-600 mb-2" /><div className="font-bold text-gray-900">Cybersecurity Audit</div></div>
                        </div>
                        <Link href="/services/consulting">
                            <Button className="bg-teal-600 hover:bg-teal-700 text-white">Get a Roadmap <ArrowRight className="ml-2 w-4 h-4" /></Button>
                        </Link>
                    </div>
                </div>

            </Section>

            {/* 📣 CTA BANNER */}
            <section className="py-20 bg-gray-900 text-white text-center">
                <div className="container mx-auto px-6 max-w-4xl">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">Not sure which model fits you?</h2>
                    <p className="text-xl text-gray-400 mb-10">
                        Let's discuss your project requirements. We can offer a hybrid model tailored to your specific needs.
                    </p>
                    <Link href="/contact">
                        <Button size="xl" className="bg-white text-gray-900 hover:bg-gray-100">
                            Talk to an Expert
                        </Button>
                    </Link>
                </div>
            </section>

        </div>
    );
}
