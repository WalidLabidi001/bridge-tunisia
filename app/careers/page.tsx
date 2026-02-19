
"use client";

import Link from 'next/link';
import Image from "next/image";
import React from 'react';
import { Briefcase, Code, Database, Server, Star, Users, MapPin, Search } from 'lucide-react';
import { Button } from "@/components/ui/Button";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Card, CardBody } from "@/components/ui/Card";

export default function Careers() {
    return (
        <div className="bg-white min-h-screen">

            {/* 🚀 HERO SECTION */}
            <section className="relative w-full h-[60vh] flex items-center justify-center overflow-hidden bg-blue-900">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop"
                        alt="Careers Hero"
                        fill
                        className="object-cover opacity-20 mixed-blend-multiply"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-blue-900 via-blue-900/40 to-transparent"></div>
                </div>

                <div className="container relative z-10 px-6 mx-auto text-center mt-20">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 text-blue-100 rounded-full text-sm font-bold mb-6 backdrop-blur-md border border-white/20">
                        <Briefcase className="w-4 h-4" /> We are hiring!
                    </div>
                    <h1 className="text-4xl lg:text-7xl font-extrabold text-white mb-6 leading-tight">
                        Build The Future <br /> of African Tech.
                    </h1>
                    <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto font-light">
                        Join a team of elite engineers working on international projects.
                        Competitive salary, remote flexibility, and continuous learning.
                    </p>
                    <Link href="#jobs">
                        <Button size="xl" className="bg-white text-blue-900 hover:bg-blue-50 shadow-xl border-none font-bold">
                            View Open Positions
                        </Button>
                    </Link>
                </div>
            </section>

            {/* 🌟 CULTURE & PERKS */}
            <Section variant="light" className="py-24">
                <SectionHeader
                    title="Why Join Bridge Tunisia?"
                    subtitle="More than a job, a career accelerator."
                />

                <div className="grid md:grid-cols-3 gap-8 text-center">
                    <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition border border-gray-100 group">
                        <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 mx-auto mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                            <GlobeIcon className="w-7 h-7" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">Global Projects</h3>
                        <p className="text-gray-600">Work with top-tier clients in Fintech, Telecom, and Insurance across Africa and Europe.</p>
                    </div>

                    <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition border border-gray-100 group">
                        <div className="w-14 h-14 bg-green-50 rounded-xl flex items-center justify-center text-green-600 mx-auto mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors">
                            <Database className="w-7 h-7" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">Top Compensation</h3>
                        <p className="text-gray-600">We offer salaries indexed to foreign currencies to protect your purchasing power.</p>
                    </div>

                    <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition border border-gray-100 group">
                        <div className="w-14 h-14 bg-purple-50 rounded-xl flex items-center justify-center text-purple-600 mx-auto mb-6 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                            <Users className="w-7 h-7" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">Community & Growth</h3>
                        <p className="text-gray-600">Weekly tech talks, certifications paid by the company, and a vibrant developer community.</p>
                    </div>
                </div>
            </Section>

            {/* 💼 JOBS LIST */}
            <section id="jobs" className="py-24 bg-white container mx-auto px-6 max-w-5xl">
                <SectionHeader title="Open Positions" subtitle="Find your next challenge." />

                <div className="space-y-4">
                    <JobCard
                        title="Senior React Developer"
                        type="Full-time"
                        location="Tunis / Remote"
                        tags={['React', 'Next.js', 'TypeScript']}
                        icon={<Code className="w-6 h-6 text-blue-500" />}
                    />
                    <JobCard
                        title="Node.js Backend Engineer"
                        type="Full-time"
                        location="Tunis / Hybrid"
                        tags={['Node', 'Express', 'PostgreSQL']}
                        icon={<Server className="w-6 h-6 text-green-500" />}
                    />
                    <JobCard
                        title="Data Engineer"
                        type="Contract"
                        location="Remote"
                        tags={['Python', 'Spark', 'AWS']}
                        icon={<Database className="w-6 h-6 text-purple-500" />}
                    />
                    <JobCard
                        title="Product Owner"
                        type="Full-time"
                        location="Tunis"
                        tags={['Agile', 'Jira', 'English']}
                        icon={<Briefcase className="w-6 h-6 text-orange-500" />}
                    />
                </div>

                <div className="mt-12 p-8 bg-gray-50 rounded-2xl text-center border border-gray-200">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Don't see your role?</h3>
                    <p className="text-gray-600 mb-6">We are always looking for talent. Send us your resume anyway.</p>
                    <Link href="mailto:careers@smartways-innovation.com">
                        <Button variant="outline">Email Us Your CV</Button>
                    </Link>
                </div>
            </section>

        </div>
    );
}

function GlobeIcon({ className }: { className?: string }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
    )
}

function JobCard({ title, type, location, tags, icon }: { title: string, type: string, location: string, tags: string[], icon: React.ReactNode }) {
    return (
        <div className="group bg-white p-6 rounded-xl border border-gray-200 hover:border-blue-500 hover:shadow-md transition-all flex flex-col md:flex-row md:items-center justify-between gap-6 cursor-pointer">
            <div className="flex items-start gap-4">
                <div className="p-3 bg-gray-50 rounded-lg group-hover:bg-blue-50 transition-colors">
                    {icon}
                </div>
                <div>
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{title}</h3>
                    <div className="flex items-center gap-3 text-sm text-gray-500 mt-1">
                        <span className="flex items-center gap-1"><Briefcase className="w-3 h-3" /> {type}</span>
                        <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {location}</span>
                    </div>
                    <div className="flex gap-2 mt-3">
                        {tags.map(tag => (
                            <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs font-semibold rounded-md">
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
            <div className="flex-shrink-0">
                <Button size="sm" className="w-full md:w-auto opacity-0 group-hover:opacity-100 transition-opacity">
                    Apply Now
                </Button>
            </div>
        </div>
    )
}
