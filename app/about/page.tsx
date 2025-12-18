import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Award, Users, Building2 } from "lucide-react";
import Image from "next/image";

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-slate-50">
            <Navbar />

            {/* Hero Banner */}
            <section className="bg-primary py-24 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-black/20" />
                <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">About Us</h1>
                    <p className="text-primary-100 text-lg max-w-2xl mx-auto">
                        Dedicated to providing advanced medical care with compassion and expertise.
                    </p>
                </div>
            </section>

            {/* Overview Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="prose prose-lg text-slate-600">
                            <Badge variant="outline" className="mb-4 text-primary border-primary/20">Our Story</Badge>
                            <h2 className="text-3xl font-bold font-heading text-slate-900 mb-6">Nirmala Multispeciality Hospital</h2>
                            <p>
                                Nirmala Multispeciality Hospital is a premier healthcare institute in Rewari, Haryana. Located at the prime location of Rajesh Pilot Chowk, Garhi Bolni Road, we are easily accessible to patients from the city and surrounding areas.
                            </p>
                            <p>
                                Our journey began with a vision to provide world-class medical facilities at affordable costs. Today, we are proud to be a trusted name in healthcare, known for our expert team of doctors, state-of-the-art infrastructure, and patient-centric approach.
                            </p>
                            <p>
                                We specialize in <strong>Mother & Child Care, ICU, Trauma, and Critical Care</strong>. Our advanced Operation Theatres, 24x7 Emergency Services, and fully equipped Labs ensure that every patient gets the best possible treatment.
                            </p>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-slate-100 p-6 rounded-2xl text-center hover:bg-primary/5 transition-colors">
                                <Building2 className="w-10 h-10 text-primary mx-auto mb-4" />
                                <h3 className="font-bold text-xl text-slate-900 mb-2">Modern</h3>
                                <p className="text-sm text-slate-500">Infrastructure</p>
                            </div>
                            <div className="bg-slate-100 p-6 rounded-2xl text-center hover:bg-primary/5 transition-colors">
                                <Users className="w-10 h-10 text-primary mx-auto mb-4" />
                                <h3 className="font-bold text-xl text-slate-900 mb-2">Expert</h3>
                                <p className="text-sm text-slate-500">Medical Team</p>
                            </div>
                            <div className="bg-slate-100 p-6 rounded-2xl text-center hover:bg-primary/5 transition-colors">
                                <Award className="w-10 h-10 text-primary mx-auto mb-4" />
                                <h3 className="font-bold text-xl text-slate-900 mb-2">Quality</h3>
                                <p className="text-sm text-slate-500">Healthcare</p>
                            </div>
                            <div className="bg-slate-100 p-6 rounded-2xl text-center hover:bg-primary/5 transition-colors">
                                <CheckCircle2 className="w-10 h-10 text-primary mx-auto mb-4" />
                                <h3 className="font-bold text-xl text-slate-900 mb-2">24x7</h3>
                                <p className="text-sm text-slate-500">Services</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Vision & Mission */}
            <section className="py-20 bg-slate-50">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                            <h3 className="text-2xl font-bold font-heading text-slate-900 mb-4 flex items-center gap-3">
                                <span className="bg-primary/10 p-2 rounded-lg text-primary">👁️</span> Our Vision
                            </h3>
                            <p className="text-slate-600 leading-relaxed">
                                To be the leading healthcare provider in the region, recognized for clinical excellence, patient satisfaction, and ethical medical practices. We aim to create a healthy society by providing accessible and advanced medical care to all.
                            </p>
                        </div>
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                            <h3 className="text-2xl font-bold font-heading text-slate-900 mb-4 flex items-center gap-3">
                                <span className="bg-primary/10 p-2 rounded-lg text-primary">🎯</span> Our Mission
                            </h3>
                            <p className="text-slate-600 leading-relaxed">
                                To heal with compassion and care. We are committed to:
                            </p>
                            <ul className="mt-4 space-y-2">
                                <li className="flex items-start gap-2 text-slate-600">
                                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                                    <span>Delivering high-quality medical services.</span>
                                </li>
                                <li className="flex items-start gap-2 text-slate-600">
                                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                                    <span>Employing the best medical talent and technology.</span>
                                </li>
                                <li className="flex items-start gap-2 text-slate-600">
                                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                                    <span>Treating every patient with dignity and respect.</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
