
"use client";

import Link from "next/link";
import Image from "next/image";
import { Globe, Heart, Shield, Users, Award, MapPin } from 'lucide-react';
import { Button } from "@/components/ui/Button";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";

export default function About() {
    return (
        <div className="bg-white min-h-screen">

            {/* 🚀 HERO SECTION */}
            <section className="relative w-full h-[60vh] flex items-center bg-gray-900 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2084&auto=format&fit=crop"
                        alt="Diverse Team"
                        fill
                        className="object-cover opacity-30 mix-blend-screen"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/40 to-transparent"></div>
                </div>

                <div className="container relative z-10 px-6 mx-auto grid lg:grid-cols-2 gap-12 items-center">
                    <div className="animate-fade-in-up">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 text-gray-100 rounded-full text-sm font-bold mb-6 backdrop-blur-md border border-white/20">
                            <Globe className="w-4 h-4" /> Global Vision
                        </div>
                        <h1 className="text-4xl lg:text-6xl font-extrabold text-white mb-6 leading-tight">
                            Bridging Talent <br /> Across Borders.
                        </h1>
                        <p className="text-xl text-gray-300 mb-8 max-w-lg leading-relaxed font-light">
                            We are the premier Pan-African ESN connecting Tunisia's engineering excellence with the continent's fastest-growing economies.
                        </p>
                    </div>
                </div>
            </section>

            {/* 🤝 MISSION & VALUES */}
            <Section variant="light" className="py-24">
                <SectionHeader
                    title="Our Purpose"
                    subtitle="More than just code, we build partnerships."
                />

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
                    <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition">
                        <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full mx-auto flex items-center justify-center mb-4"><Users className="w-6 h-6" /></div>
                        <h3 className="font-bold text-gray-900 mb-2">People First</h3>
                        <p className="text-sm text-gray-500">We invest in our talent's growth because happy engineers write better code.</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition">
                        <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full mx-auto flex items-center justify-center mb-4"><Shield className="w-6 h-6" /></div>
                        <h3 className="font-bold text-gray-900 mb-2">Trust & Transparency</h3>
                        <p className="text-sm text-gray-500">No hidden fees, strict NDAs, and clear communication channels.</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition">
                        <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-full mx-auto flex items-center justify-center mb-4"><Award className="w-6 h-6" /></div>
                        <h3 className="font-bold text-gray-900 mb-2">Excellence</h3>
                        <p className="text-sm text-gray-500">We don't settle for 'good enough'. We aim for world-class standards.</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition">
                        <div className="w-12 h-12 bg-red-100 text-red-600 rounded-full mx-auto flex items-center justify-center mb-4"><Heart className="w-6 h-6" /></div>
                        <h3 className="font-bold text-gray-900 mb-2">Passion</h3>
                        <p className="text-sm text-gray-500">We love technology and solving complex problems for our clients.</p>
                    </div>
                </div>
            </Section>

            {/* 🌍 FOOTPRINT */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-sm font-bold text-indigo-600 uppercase tracking-widest mb-2">Where we operate</h2>
                        <h2 className="text-3xl font-extrabold text-gray-900 mb-6">A Strategic Presence</h2>
                        <p className="text-gray-600 mb-8 text-lg">
                            Headquartered in Tunis, the tech hub of North Africa, with a commercial presence in Kinshasa to serve the CEMAC region.
                        </p>
                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <MapPin className="w-6 h-6 text-indigo-600 mt-1" />
                                <div>
                                    <h3 className="font-bold text-gray-900">Tunis, Tunisia</h3>
                                    <p className="text-sm text-gray-500">Delivery Center & HQ<br />Les Berges du Lac 1</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <MapPin className="w-6 h-6 text-indigo-600 mt-1" />
                                <div>
                                    <h3 className="font-bold text-gray-900">Kinshasa, RDC</h3>
                                    <p className="text-sm text-gray-500">Business Development Office<br />Gombe, Avenue de la Justice</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="relative h-[400px] bg-gray-100 rounded-3xl overflow-hidden shadow-inner">
                        {/* Placeholder map illustration */}
                        <Image
                            src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop"
                            alt="World Map"
                            fill
                            className="object-cover opacity-50 grayscale"
                        />
                        <div className="absolute top-1/4 left-1/2 w-4 h-4 bg-indigo-600 rounded-full animate-ping"></div>
                        <div className="absolute top-1/4 left-1/2 w-4 h-4 bg-indigo-600 rounded-full border-2 border-white"></div>
                        {/* Mock positioning for Kinshasa roughly */}
                        <div className="absolute top-1/2 left-1/2 translate-y-12 translate-x-4 w-4 h-4 bg-indigo-600 rounded-full animate-ping animation-delay-2000"></div>
                        <div className="absolute top-1/2 left-1/2 translate-y-12 translate-x-4 w-4 h-4 bg-indigo-600 rounded-full border-2 border-white"></div>
                    </div>
                </div>
            </section>

            {/* 📣 TEAM */}
            <Section variant="light" className="py-24">
                <SectionHeader title="Nos co-fondateurs" centered />
                <div className="flex flex-col md:flex-row justify-center gap-16 text-center max-w-4xl mx-auto">

                    <div className="group">
                        <div className="relative w-56 h-56 mx-auto rounded-full overflow-hidden mb-6 border-4 border-white shadow-xl group-hover:border-indigo-500 transition-colors">
                            <Image
                                src="/team/laurent-atua.jpg"
                                alt="Laurent Atua"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <h3 className="text-2xl font-bold text-blue-900">Laurent Atua</h3>
                        <p className="text-gray-600 font-medium text-lg mt-2">Co-fondateur & Directeur associé</p>
                    </div>

                    <div className="group">
                        <div className="relative w-56 h-56 mx-auto rounded-full overflow-hidden mb-6 border-4 border-white shadow-xl group-hover:border-indigo-500 transition-colors">
                            <Image
                                src="/team/walid-labidi.jpg"
                                alt="Walid Labidi"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <h3 className="text-2xl font-bold text-blue-900">Walid Labidi</h3>
                        <p className="text-gray-600 font-medium text-lg mt-2">Co-fondateur & Directeur associé</p>
                    </div>

                </div>
            </Section>

        </div>
    );
}
