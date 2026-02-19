
"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar, User } from 'lucide-react';
import { Button } from "@/components/ui/Button";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Card, CardBody } from "@/components/ui/Card";

export default function Blog() {
    const posts = [
        {
            id: 1,
            title: "Why Tunisia is the Next Tech Hub for Francophone Africa",
            category: "Market Analysis",
            date: "Feb 14, 2026",
            author: "Walid Kaddour",
            excerpt: "With over 10,000 engineering graduates annually and a strategic location, Tunisia offers a unique value proposition for European and African companies.",
            image: "https://images.unsplash.com/photo-1531771686035-25f47595cb7f?q=80&w=1505&auto=format&fit=crop"
        },
        {
            id: 2,
            title: "Remote Work: Managing Distributed Teams Across Timezones",
            category: "Best Practices",
            date: "Jan 28, 2026",
            author: "Laurent Atua",
            excerpt: "Lessons learned from scaling our Kinshasa-Tunisia operations. Tools, rituals, and culture hacks for success.",
            image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1471&auto=format&fit=crop"
        },
        {
            id: 3,
            title: "Fintech regulations in CEMAC: What you need to know",
            category: "Legal & Compliance",
            date: "Jan 10, 2026",
            author: "Sarah Ben Ali",
            excerpt: "A deep dive into the new banking regulations affecting mobile money operators in Central Africa.",
            image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1470&auto=format&fit=crop"
        },
        {
            id: 4,
            title: "Microservices vs Monolith: Choosing the Right Architecture",
            category: "Tech",
            date: "Dec 15, 2025",
            author: "Tech Team",
            excerpt: "When to split your application into services and when to keep it simple. A practical guide for startups.",
            image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop"
        }
    ];

    return (
        <div className="bg-white min-h-screen">

            {/* 🚀 HERO SECTION */}
            <section className="relative w-full h-[50vh] flex items-center bg-gray-900 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="https://images.unsplash.com/photo-1499750310159-5b9887034297?q=80&w=2069&auto=format&fit=crop"
                        alt="Blog Hero"
                        fill
                        className="object-cover opacity-20"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/40 to-transparent"></div>
                </div>

                <div className="container relative z-10 px-6 mx-auto text-center mt-12">
                    <h1 className="text-4xl lg:text-6xl font-extrabold text-white mb-6">
                        Insights & News
                    </h1>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto font-light">
                        Expert perspectives on technology, outsourcing, and digital transformation in Africa.
                    </p>
                </div>
            </section>

            {/* 📰 POSTS GRID */}
            <Section variant="light" className="py-24">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {posts.map(post => (
                        <div key={post.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 flex flex-col h-full cursor-pointer">
                            <div className="relative h-56 w-full overflow-hidden">
                                <Image
                                    src={post.image}
                                    alt={post.title}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                                />
                                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-gray-900 uppercase tracking-wider shadow-sm">
                                    {post.category}
                                </div>
                            </div>
                            <div className="p-8 flex flex-col flex-grow">
                                <div className="flex items-center gap-4 text-xs text-gray-400 mb-4">
                                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {post.date}</span>
                                    <span className="flex items-center gap-1"><User className="w-3 h-3" /> {post.author}</span>
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors leading-tight">
                                    {post.title}
                                </h3>
                                <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-3">
                                    {post.excerpt}
                                </p>
                                <div className="mt-auto pt-6 border-t border-gray-100 flex items-center text-blue-600 font-bold text-sm gap-2 opacity-80 group-hover:opacity-100 transition-opacity">
                                    Read Article <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Pagination Placeholder */}
                <div className="mt-16 flex justify-center gap-2">
                    <Button variant="outline" className="w-10 h-10 p-0 flex items-center justify-center bg-blue-600 text-white border-blue-600">1</Button>
                    <Button variant="outline" className="w-10 h-10 p-0 flex items-center justify-center hover:bg-gray-100">2</Button>
                    <Button variant="outline" className="w-10 h-10 p-0 flex items-center justify-center hover:bg-gray-100">3</Button>
                    <Button variant="outline" className="px-4 hover:bg-gray-100">Next</Button>
                </div>
            </Section>

            {/* 📣 NEWSLETTER */}
            <section className="py-20 bg-gray-50 border-t border-gray-200">
                <div className="container mx-auto px-6 max-w-xl text-center">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Subscribe to our newsletter</h2>
                    <p className="text-gray-600 mb-8">Get the latest trends and updates delivered to your inbox weekly.</p>
                    <div className="flex gap-2">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                        />
                        <Button className="bg-gray-900 text-white hover:bg-gray-800">Subscribe</Button>
                    </div>
                </div>
            </section>

        </div>
    );
}
