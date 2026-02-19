
"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle, Code, Cpu, Globe, Users, Zap, Briefcase, ChevronRight, ShieldCheck, Star } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Card, CardHeader, CardBody, CardFooter } from "@/components/ui/Card";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen font-sans antialiased text-gray-900 bg-white">

      {/* 🚀 HERO SECTION */}
      <section className="relative w-full min-h-[85vh] flex items-center justify-center overflow-hidden bg-slate-900">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop"
            alt="Technology Background"
            fill
            className="object-cover opacity-20"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-blue-900/40"></div>
        </div>

        <div className="container relative z-10 px-6 mx-auto text-center lg:text-left pt-20">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

            {/* Text Content */}
            <div className="flex-1 max-w-3xl animate-fade-in-up">
              <div className="inline-flex items-center px-4 py-2 mb-6 text-sm font-semibold text-blue-200 bg-white/5 rounded-full border border-white/10 backdrop-blur-sm">
                <span className="w-2 h-2 mr-2 bg-green-400 rounded-full animate-pulse"></span>
                Available for new projects
              </div>

              <h1 className="text-5xl font-extrabold tracking-tight text-white lg:text-7xl mb-6 leading-[1.1]">
                World-Class Tech <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">
                  Talent from Tunisia
                </span>
              </h1>

              <p className="mb-8 text-xl text-gray-300 leading-relaxed font-light max-w-2xl">
                Bridge Tunisia connects ambitious enterprises in RDC & Africa with elite engineering teams.
                <strong className="text-white font-medium"> Staff Augmentation</strong>, <strong className="text-white font-medium">Consulting</strong>, and <strong className="text-white font-medium">Delivery</strong> excellence.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link href="/contact">
                  <Button size="xl" className="rounded-full shadow-blue-500/20 shadow-2xl w-full sm:w-auto">
                    Start Your Project
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Link href="/services">
                  <Button variant="outline" size="xl" className="rounded-full border-white/20 text-white hover:bg-white/10 hover:border-white w-full sm:w-auto">
                    Our Services
                  </Button>
                </Link>
              </div>

              <div className="mt-12 flex items-center gap-8 justify-center lg:justify-start text-sm font-medium text-gray-400">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    <div className="w-8 h-8 rounded-full border-2 border-slate-900 bg-gray-200 overflow-hidden relative"><Image src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=64&h=64" alt="User" fill /></div>
                    <div className="w-8 h-8 rounded-full border-2 border-slate-900 bg-gray-200 overflow-hidden relative"><Image src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=64&h=64" alt="User" fill /></div>
                    <div className="w-8 h-8 rounded-full border-2 border-slate-900 bg-gray-200 overflow-hidden relative"><Image src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=64&h=64" alt="User" fill /></div>
                  </div>
                  <span>Trusted by 50+ Partners</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span>4.9/5 Client Rating</span>
                </div>
              </div>
            </div>

            {/* Visual/Image */}
            <div className="flex-1 w-full max-w-lg lg:max-w-xl hidden lg:block relative group perspective-1000">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl blur opacity-30 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative rounded-2xl border border-white/10 shadow-2xl overflow-hidden aspect-[4/3]">
                <Image
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop"
                  alt="Team working"
                  fill
                  className="object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-blue-900/20 mix-blend-multiply"></div>

                {/* Floating Card */}
                <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-lg border border-white/20 animate-float">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                      <CheckCircle className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">Project Delivered</p>
                      <p className="text-xs text-gray-500">On time • Within budget</p>
                    </div>
                    <div className="ml-auto font-mono text-green-600 text-sm font-bold">
                      100%
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 🏆 CLIENTS STRIP */}
      <section className="py-8 border-b border-gray-100 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Text Logos for simplicity, realistically these would be SVGs */}
            {['ORANGE', 'VODACOM', 'CANAL+', 'TOTAL ENERGIES', 'AXA'].map((logo) => (
              <span key={logo} className="text-xl font-black text-gray-400 tracking-tighter hover:text-indigo-900 cursor-pointer transition-colors">{logo}</span>
            ))}
          </div>
        </div>
      </section>

      {/* 💎 SERVICES GRID */}
      <Section variant="light" grid gridCols={3} className="relative">
        <div className="col-span-full mb-12 text-center max-w-3xl mx-auto">
          <h2 className="text-sm font-bold text-indigo-600 uppercase tracking-widest mb-2">Our Capabilities</h2>
          <h3 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6">Built for Scale & Speed</h3>
          <p className="text-xl text-gray-500">Comprehensive IT services tailored for African enterprises looking to accelerate their digital roadmap.</p>
        </div>

        <Card className="border-t-4 border-indigo-500 group h-full hover:shadow-2xl transition-all duration-300">
          <div className="h-48 relative overflow-hidden">
            <Image src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=800&q=80" alt="Staff Augmentation" fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
            <div className="absolute inset-0 bg-indigo-900/60 group-hover:bg-indigo-900/40 transition-colors"></div>
            <div className="absolute bottom-4 left-6 text-white font-bold text-xl flex items-center gap-2">
              <Users className="w-6 h-6" /> Staff Augmentation
            </div>
          </div>
          <CardBody>
            <p className="mb-4 text-gray-600">Instantly scale your dev team with Senior Engineers (5y+ exp) who adapt to your culture and timezone.</p>
            <ul className="space-y-3 text-sm text-gray-500 mb-6">
              <li className="flex gap-2 items-center"><div className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></div> Top 5% Talent Vetted</li>
              <li className="flex gap-2 items-center"><div className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></div> Seamless Onboarding (10 days)</li>
            </ul>
          </CardBody>
          <CardFooter className="bg-white border-t-0 pt-0">
            <Link href="/services/staff-augmentation" className="w-full">
              <Button variant="outline" className="w-full justify-between group-hover:bg-indigo-50 group-hover:text-indigo-700 group-hover:border-indigo-200">
                Find Talent <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </CardFooter>
        </Card>

        <Card className="border-t-4 border-purple-500 group h-full hover:shadow-2xl transition-all duration-300">
          <div className="h-48 relative overflow-hidden">
            <Image src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80" alt="Outsourcing" fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
            <div className="absolute inset-0 bg-purple-900/60 group-hover:bg-purple-900/40 transition-colors"></div>
            <div className="absolute bottom-4 left-6 text-white font-bold text-xl flex items-center gap-2">
              <Briefcase className="w-6 h-6" /> Managed Delivery
            </div>
          </div>
          <CardBody>
            <p className="mb-4 text-gray-600">End-to-end software development outsourcing. We build your MVP or Enterprise system while you focus on business.</p>
            <ul className="space-y-3 text-sm text-gray-500 mb-6">
              <li className="flex gap-2 items-center"><div className="w-1.5 h-1.5 bg-purple-500 rounded-full"></div> Agile / Scrum Governance</li>
              <li className="flex gap-2 items-center"><div className="w-1.5 h-1.5 bg-purple-500 rounded-full"></div> Mobile & Web Apps</li>
            </ul>
          </CardBody>
          <CardFooter className="bg-white border-t-0 pt-0">
            <Link href="/services/outsourcing" className="w-full">
              <Button variant="outline" className="w-full justify-between group-hover:bg-purple-50 group-hover:text-purple-700 group-hover:border-purple-200">
                View Projects <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </CardFooter>
        </Card>

        <Card className="border-t-4 border-teal-500 group h-full hover:shadow-2xl transition-all duration-300">
          <div className="h-48 relative overflow-hidden">
            <Image src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80" alt="Consulting" fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
            <div className="absolute inset-0 bg-teal-900/60 group-hover:bg-teal-900/40 transition-colors"></div>
            <div className="absolute bottom-4 left-6 text-white font-bold text-xl flex items-center gap-2">
              <Zap className="w-6 h-6" /> Digital Consulting
            </div>
          </div>
          <CardBody>
            <p className="mb-4 text-gray-600">Navigate your digital transformation with confidence. Cloud migration, Data strategy, and Security audits.</p>
            <ul className="space-y-3 text-sm text-gray-500 mb-6">
              <li className="flex gap-2 items-center"><div className="w-1.5 h-1.5 bg-teal-500 rounded-full"></div> Cloud Architecture (AWS/Azure)</li>
              <li className="flex gap-2 items-center"><div className="w-1.5 h-1.5 bg-teal-500 rounded-full"></div> Cybersecurity & Compliance</li>
            </ul>
          </CardBody>
          <CardFooter className="bg-white border-t-0 pt-0">
            <Link href="/services/consulting" className="w-full">
              <Button variant="outline" className="w-full justify-between group-hover:bg-teal-50 group-hover:text-teal-700 group-hover:border-teal-200">
                Get Advice <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </CardFooter>
        </Card>
      </Section>

      {/* 🚀 WHY US - Split with IMAGE */}
      <section className="py-24 bg-white overflow-hidden relative">
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            <div className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?q=80&w=1469&auto=format&fit=crop"
                alt="Why Bridge Tunisia"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/90 via-transparent to-transparent"></div>
              <div className="absolute bottom-10 left-10 text-white max-w-sm">
                <p className="text-lg font-light italic opacity-90">"Bridge Tunisia has transformed our delivery capacity. The quality of code is identical to our Paris team, but faster."</p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/20"></div>
                  <div>
                    <p className="font-bold">Jean-Marc D.</p>
                    <p className="text-xs opacity-75">CTO, Fintech France</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-sm font-bold text-indigo-600 uppercase tracking-widest mb-2">Why Bridge Tunisia?</h2>
              <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mb-8 leading-tight">Cultural Alignment & <br />Technical Excellence</h2>
              <p className="text-lg text-gray-600 mb-10 leading-relaxed">
                We believe that successful outsourcing is about more than just cost. It's about communication, shared values, and proximity. Tunisia offers the perfect blend of European-standard education and African dynamism.
              </p>

              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-indigo-50 flex items-center justify-center flex-shrink-0">
                    <Globe className="w-7 h-7 text-indigo-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-gray-900">Timezone Proximity</h3>
                    <p className="text-gray-500 leading-relaxed">GMT+1 Timezone allows for full-day overlap with European and West African teams. No more midnight calls.</p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-indigo-50 flex items-center justify-center flex-shrink-0">
                    <Code className="w-7 h-7 text-indigo-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-gray-900">Elite Education</h3>
                    <p className="text-gray-500 leading-relaxed">Tunisia produces 10k+ engineers yearly with a strong focus on mathematics and computer science.</p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-indigo-50 flex items-center justify-center flex-shrink-0">
                    <ShieldCheck className="w-7 h-7 text-indigo-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-gray-900">GDPR Compliance</h3>
                    <p className="text-gray-500 leading-relaxed">We adhere to the strictest data protection standards, ensuring your intellectual property is safe.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 📣 CTA BANNER */}
      <section className="py-20 container mx-auto px-6">
        <div className="bg-slate-900 rounded-3xl p-12 md:p-24 text-center text-white shadow-2xl relative overflow-hidden group">
          {/* Background Image Parallax */}
          <Image
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop"
            alt="Space Background"
            fill
            className="object-cover opacity-20 group-hover:scale-105 transition-transform duration-1000"
          />
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to accelerate?</h2>
            <p className="text-xl text-gray-300 mb-10">
              Schedule a 30-min discovery call with our Solutions Architect. No commitment, just value.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="xl" className="bg-indigo-600 hover:bg-indigo-700 text-white border-none shadow-xl w-full sm:w-auto">
                  Book a Call
                </Button>
              </Link>
              <Link href="/services">
                <Button size="xl" variant="outline" className="text-white border-gray-600 hover:bg-white/10 w-full sm:w-auto">
                  Browse Profiles
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
