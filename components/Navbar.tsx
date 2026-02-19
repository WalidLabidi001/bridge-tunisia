
"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Menu, X, ArrowRight, ChevronDown, Flag } from "lucide-react";
import { Button } from "./ui/Button";

export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        {
            name: "Services",
            href: "/services",
            dropdown: [
                { name: "Staff Augmentation", href: "/services/staff-augmentation" },
                { name: "Outsourcing / Delivery", href: "/services/outsourcing" },
                { name: "Digital Consulting", href: "/services/consulting" },
                { name: "Training / Academy", href: "/services/training" },
            ],
        },
        { name: "Industries", href: "/industries" },
        { name: "Case Studies", href: "/case-studies" },
        { name: "Company", href: "/about" },
        { name: "Careers", href: "/careers" },
        { name: "Blog", href: "/blog" },
    ];

    return (
        <nav
            className={`fixed top-0 z-50 w-full transition-all duration-300 ${scrolled ? "bg-white/95 backdrop-blur-md shadow-md py-2" : "bg-white py-4 border-b border-transparent"
                }`}
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <div className="flex-shrink-0 flex items-center gap-2">
                        <Link href="/" className="flex items-center gap-2 group">
                            <Image
                                src="/logo.png"
                                alt="TunCoTalent"
                                width={500}
                                height={200}
                                className={`w-auto object-contain transition-all duration-300 ${scrolled ? 'h-20 md:h-24' : 'h-24 md:h-36'}`}
                                unoptimized
                                priority
                            />
                        </Link>
                    </div>

                    {/* Desktop Nav */}
                    <div className="hidden lg:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <div
                                key={link.name}
                                className="relative group"
                                onMouseEnter={() => setActiveDropdown(link.name)}
                                onMouseLeave={() => setActiveDropdown(null)}
                            >
                                {link.dropdown ? (
                                    <>
                                        <button
                                            className="flex items-center text-sm font-semibold text-gray-600 hover:text-indigo-600 transition-colors py-2 focus:outline-none"
                                        >
                                            {link.name}
                                            <ChevronDown className="ml-1 h-3 w-3" />
                                        </button>

                                        {/* Dropdown */}
                                        <div className="absolute top-full -left-4 w-64 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-left z-50">
                                            <div className="bg-white rounded-xl shadow-xl border border-gray-100 p-2 overflow-hidden ring-1 ring-black ring-opacity-5">
                                                {link.dropdown.map((subItem) => (
                                                    <Link
                                                        key={subItem.name}
                                                        href={subItem.href}
                                                        className="block px-4 py-3 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-700 rounded-lg transition-colors"
                                                    >
                                                        {subItem.name}
                                                    </Link>
                                                ))}
                                            </div>
                                        </div>
                                    </>
                                ) : (
                                    <Link
                                        href={link.href}
                                        className="flex items-center text-sm font-semibold text-gray-600 hover:text-indigo-600 transition-colors py-2"
                                    >
                                        {link.name}
                                    </Link>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* CTA */}
                    <div className="hidden lg:flex items-center gap-4">
                        <Link href="/contact" className="text-sm font-semibold text-gray-500 hover:text-indigo-600">
                            Contact Us
                        </Link>
                        <Button variant="primary" size="sm" className="rounded-full px-6">
                            Get Started <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="flex lg:hidden">
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            type="button"
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-indigo-600 hover:bg-gray-100 focus:outline-none"
                        >
                            <span className="sr-only">Open main menu</span>
                            {isMenuOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="lg:hidden absolute top-full left-0 w-full bg-white border-b border-gray-100 shadow-xl max-h-[80vh] overflow-y-auto">
                    <div className="px-4 py-6 space-y-4">
                        {navLinks.map((link) => (
                            <div key={link.name}>
                                <Link
                                    href={link.href}
                                    className="block text-base font-bold text-gray-900 hover:text-indigo-600 mb-2"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {link.name}
                                </Link>
                                {link.dropdown && (
                                    <div className="pl-4 border-l-2 border-gray-100 space-y-2 mt-2">
                                        {link.dropdown.map((subItem) => (
                                            <Link
                                                key={subItem.name}
                                                href={subItem.href}
                                                className="block text-sm text-gray-600 hover:text-indigo-600 py-1"
                                                onClick={() => setIsMenuOpen(false)}
                                            >
                                                {subItem.name}
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                        <div className="pt-6 border-t border-gray-100">
                            <Button variant="primary" className="w-full justify-center rounded-full" onClick={() => setIsMenuOpen(false)}>
                                Request a Proposal
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
}
