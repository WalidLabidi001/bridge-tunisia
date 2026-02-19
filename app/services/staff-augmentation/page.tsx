
"use client";

import Link from "next/link";
import Image from "next/image";
import { CheckCircle, Clock, Code, Users, Zap, Search, ShieldCheck, PlayCircle, BarChart, Server } from 'lucide-react';
import { Button } from "@/components/ui/Button";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Card, CardHeader, CardBody, CardFooter } from "@/components/ui/Card";

export default function StaffAugmentation() {
    return (
        <div className="bg-white min-h-screen">

            {/* 🚀 HERO SECTION */}
            <section className="relative w-full h-[60vh] flex items-center bg-indigo-900 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop"
                        alt="Staff Augmentation Hero"
                        fill
                        className="object-cover opacity-30 mix-blend-multiply"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-indigo-900 via-indigo-900/80 to-transparent"></div>
                </div>

                <div className="container relative z-10 px-6 mx-auto grid lg:grid-cols-2 gap-12 items-center">
                    <div className="animate-fade-in-up">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 text-indigo-100 rounded-full text-sm font-bold mb-6 backdrop-blur-md border border-white/20">
                            <Users className="w-4 h-4" /> Team Extension Model
                        </div>
                        <h1 className="text-4xl lg:text-6xl font-extrabold text-white mb-6 leading-tight">
                            Extend Your Team <br /> With Top 1% Talent
                        </h1>
                        <p className="text-xl text-indigo-100 mb-8 max-w-lg leading-relaxed font-light">
                            Hire Senior Developers, QA Engineers, and Architects from Tunisia.
                            Integrated into your team, aligned with your culture, working in your timezone.
                        </p>
                        <div className="flex gap-4">
                            <Link href="/contact">
                                <Button size="xl" className="bg-white text-indigo-900 hover:bg-indigo-50 font-bold">
                                    Find Talent in 48h
                                </Button>
                            </Link>
                            <Link href="#process">
                                <Button size="xl" variant="outline" className="text-white border-white/30 hover:bg-white/10">
                                    How it works
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* 🧬 ROLES GRID */}
            <Section variant="light" className="py-24">
                <SectionHeader
                    title="Profiles We Provide"
                    subtitle="Experienced professionals ready to join your sprints immediately."
                />

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    <RoleCard role="Fullstack JS" stack="React, Node, Next" icon={<Code className="w-6 h-6" />} />
                    <RoleCard role="DevOps & Cloud" stack="AWS, K8s, Terraform" icon={<Zap className="w-6 h-6" />} />
                    <RoleCard role="Data Engineers" stack="Python, Spark, Airflow" icon={<BarChart className="w-6 h-6" />} />
                    <RoleCard role="Mobile Devs" stack="Flutter, React Native" icon={<Users className="w-6 h-6" />} />
                    <RoleCard role="QA Automation" stack="Selenium, Cypress" icon={<ShieldCheck className="w-6 h-6" />} />
                    <RoleCard role="Java / Spring" stack="Microservices, Kafka" icon={<Server className="w-6 h-6" />} />
                    <RoleCard role=".NET Core" stack="Azure, C#, SQL" icon={<Code className="w-6 h-6" />} />
                    <RoleCard role="Python / AI" stack="Django, FastAPI, PyTorch" icon={<Search className="w-6 h-6" />} />
                </div>
            </Section>

            {/* 🔄 PROCESS STEPS */}
            <Section variant="white" className="py-24">
                <div id="process" className="grid lg:grid-cols-2 gap-16 items-center">

                    <div className="relative h-[600px] w-full rounded-2xl overflow-hidden shadow-2xl lg:order-2">
                        <Image
                            src="https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=2070&auto=format&fit=crop"
                            alt="Recruitment Process"
                            fill
                            className="object-cover"
                        />
                    </div>

                    <div className="lg:order-1">
                        <h2 className="text-sm font-bold text-indigo-600 uppercase tracking-widest mb-2">Our Process</h2>
                        <h2 className="text-3xl lg:text-5xl font-extrabold text-gray-900 mb-8">From Request to Onboarding in 10 Days.</h2>

                        <div className="space-y-10">
                            <div className="flex gap-6 relative">
                                <div className="flex flex-col items-center">
                                    <div className="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-lg z-10 shadow-lg">1</div>
                                    <div className="h-full w-0.5 bg-gray-200 mt-2"></div>
                                </div>
                                <div className="pb-10">
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">Sourcing & Pre-Vetting</h3>
                                    <p className="text-gray-500 text-sm">We scan our internal pool of 500+ engineers. We conduct technical tests (coding challenges) and English proficiency interviews.</p>
                                </div>
                            </div>

                            <div className="flex gap-6 relative">
                                <div className="flex flex-col items-center">
                                    <div className="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-lg z-10 shadow-lg">2</div>
                                    <div className="h-full w-0.5 bg-gray-200 mt-2"></div>
                                </div>
                                <div className="pb-10">
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">Client Interview</h3>
                                    <p className="text-gray-500 text-sm">You interview the shortlisted candidates. You validate the hard skills and the culture fit. No easier way to hire.</p>
                                </div>
                            </div>

                            <div className="flex gap-6 relative">
                                <div className="flex flex-col items-center">
                                    <div className="w-10 h-10 rounded-full bg-green-500 text-white flex items-center justify-center font-bold text-lg z-10 shadow-lg">3</div>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">Onboarding & Equip</h3>
                                    <p className="text-gray-500 text-sm">We handle the contracts, setup the workstations, and ensure they have access to your Jira/Slack/Git from Day 1.</p>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </Section>

            {/* ⏱ VALUE PROPS GRID */}
            <section className="py-20 bg-indigo-900 text-white">
                <div className="container mx-auto px-6">
                    <div className="grid md:grid-cols-3 gap-8 text-center divide-x divide-indigo-800">
                        <div className="p-4">
                            <Clock className="w-12 h-12 text-blue-400 mx-auto mb-4" />
                            <h3 className="text-xl font-bold mb-2">Fast Deployment</h3>
                            <p className="text-indigo-200 text-sm">Average time to start is 10-15 days.</p>
                        </div>
                        <div className="p-4">
                            <Users className="w-12 h-12 text-blue-400 mx-auto mb-4" />
                            <h3 className="text-xl font-bold mb-2">Easy Scaling</h3>
                            <p className="text-indigo-200 text-sm">Scale up or down with 30-day notice.</p>
                        </div>
                        <div className="p-4">
                            <Zap className="w-12 h-12 text-blue-400 mx-auto mb-4" />
                            <h3 className="text-xl font-bold mb-2">Zero Overhead</h3>
                            <p className="text-indigo-200 text-sm">No office costs, no payroll headaches.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 📣 CTA */}
            <section className="py-24 bg-gray-50 text-center">
                <div className="container mx-auto px-6 max-w-2xl">
                    <h2 className="text-3xl font-bold text-gray-900 mb-6">Need a specific profile?</h2>
                    <p className="text-gray-600 mb-8">
                        Fill out our talent request form and receive CVs within 24 hours.
                    </p>
                    <Link href="/contact">
                        <Button size="xl" className="shadow-xl">
                            Request Talent Now
                        </Button>
                    </Link>
                </div>
            </section>

        </div>
    );
}

// Helper Component for the grid
function RoleCard({ role, stack, icon }: { role: string, stack: string, icon: React.ReactNode }) {
    return (
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-lg hover:border-indigo-100 transition-all group text-center cursor-default">
            <div className="w-12 h-12 mx-auto bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600 mb-4 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                {icon}
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-1">{role}</h3>
            <p className="text-xs text-gray-500 font-medium">{stack}</p>
        </div>
    )
}
