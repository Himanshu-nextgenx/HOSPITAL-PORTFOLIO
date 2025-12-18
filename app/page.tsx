import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { DoctorCard } from "@/components/doctor-card";
import { DepartmentCard } from "@/components/department-card";
import { doctors, departments, facilities } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

export default function Home() {
    // Show only first 4 doctors and 6 departments on home page
    const featuredDoctors = doctors.slice(0, 4);
    const featuredDepartments = departments.slice(0, 6);

    return (
        <div className="min-h-screen bg-slate-50 font-sans">
            <Navbar />

            <Hero />

            {/* About Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="flex flex-col md:flex-row gap-12 items-center">
                        <div className="md:w-1/2">
                            <div className="relative">
                                <div className="aspect-video bg-slate-200 rounded-2xl overflow-hidden shadow-lg">
                                    {/* Placeholder for About Image */}
                                    <div className="w-full h-full bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center text-slate-400">
                                        Hospital Interior
                                    </div>
                                </div>
                                <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-xl border border-slate-100 hidden lg:block">
                                    <p className="font-bold text-4xl text-primary">10+</p>
                                    <p className="text-slate-600">Years of Service</p>
                                </div>
                            </div>
                        </div>
                        <div className="md:w-1/2">
                            <Badge variant="outline" className="mb-4 text-primary border-primary/20">About Us</Badge>
                            <h2 className="text-3xl md:text-4xl font-bold font-heading text-slate-900 mb-6">
                                Committed To Your <span className="text-primary">Health & Happiness</span>
                            </h2>
                            <p className="text-slate-600 mb-6 leading-relaxed">
                                Nirmala Multispeciality Hospital is a state-of-the-art healthcare facility dedicated to providing comprehensive medical care tailored to the needs of our community. With a focus on Mother & Child care, Trauma, and Critical Care, we ensure that every patient receives the highest standard of treatment.
                            </p>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                                {facilities.slice(0, 6).map((facility, index) => (
                                    <li key={index} className="flex items-center gap-2 text-slate-700 font-medium">
                                        <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                                        {facility}
                                    </li>
                                ))}
                            </ul>
                            <Button asChild size="lg" className="rounded-full">
                                <Link href="/about">Know More About Us</Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Departments Section */}
            <section className="py-20 bg-slate-50">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <Badge variant="outline" className="mb-4 text-primary border-primary/20">Centers of Excellence</Badge>
                        <h2 className="text-3xl md:text-4xl font-bold font-heading text-slate-900 mb-4">Our Departments</h2>
                        <p className="text-slate-600">Specialized care across multiple disciplines, led by experienced specialists.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {featuredDepartments.map((dept, index) => (
                            <DepartmentCard key={index} {...dept} />
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <Button variant="outline" size="lg" asChild className="rounded-full">
                            <Link href="/departments">View All Departments <ArrowRight className="w-4 h-4 ml-2" /></Link>
                        </Button>
                    </div>
                </div>
            </section>

            {/* Doctors Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                        <div className="max-w-2xl">
                            <Badge variant="outline" className="mb-4 text-primary border-primary/20">Our Team</Badge>
                            <h2 className="text-3xl md:text-4xl font-bold font-heading text-slate-900 mb-4">Meet Our Experts</h2>
                            <p className="text-slate-600">Highly qualified and compassionate doctors dedicated to your well-being.</p>
                        </div>
                        <Button variant="ghost" className="text-primary hover:text-primary/80 hidden md:flex" asChild>
                            <Link href="/doctors">View All Doctors <ArrowRight className="w-4 h-4 ml-2" /></Link>
                        </Button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {featuredDoctors.map((doctor, index) => (
                            <DoctorCard key={index} {...doctor} delay={index * 0.1} />
                        ))}
                    </div>

                    <div className="md:hidden mt-8 text-center">
                        <Button variant="outline" asChild className="rounded-full w-full">
                            <Link href="/doctors">View All Doctors</Link>
                        </Button>
                    </div>
                </div>
            </section>

            {/* OPD Timings Banner */}
            <section className="py-16 bg-gradient-to-r from-primary to-secondary text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-black/10" />
                <div className="container mx-auto px-4 md:px-6 relative z-10">
                    <div className="flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">OPD Timings</h2>
                            <div className="flex flex-col sm:flex-row gap-8 mt-6">
                                <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20">
                                    <p className="text-primary-100 text-sm uppercase tracking-wider font-semibold mb-1">Morning</p>
                                    <p className="text-2xl font-bold">09:00 AM – 02:00 PM</p>
                                </div>
                                <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20">
                                    <p className="text-primary-100 text-sm uppercase tracking-wider font-semibold mb-1">Evening</p>
                                    <p className="text-2xl font-bold">05:00 PM – 07:00 PM</p>
                                </div>
                            </div>
                            <div className="mt-6 bg-white/20 inline-block p-3 rounded-lg">
                                <p className="font-semibold">✨ Tuesday Special: Orthopedic Consultation + Lab & Medicines Discount</p>
                            </div>
                        </div>
                        <div>
                            <Button size="lg" variant="secondary" className="rounded-full h-14 px-8 text-lg font-bold shadow-2xl" asChild>
                                <Link href="/contact">Book Appointment Now</Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact / Map Section Preview */}
            <section className="py-20 bg-slate-50">
                <div className="container mx-auto px-4 md:px-6 text-center">
                    <Badge variant="outline" className="mb-4 text-primary border-primary/20">Visit Us</Badge>
                    <h2 className="text-3xl md:text-4xl font-bold font-heading text-slate-900 mb-8">How to Find Us</h2>

                    <div className="grid md:grid-cols-2 gap-8 items-center bg-white p-2 rounded-2xl shadow-sm border border-slate-100">
                        <div className="w-full h-[400px] bg-slate-200 rounded-xl overflow-hidden relative">
                            {/* Google Map Embed Placeholder - In production use real iframe */}
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1578.432658145108!2d76.6115!3d28.2435!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDE0JzM2LjYiTiA3NsKwMzYnNDEuNCJF!5e0!3m2!1sen!2sin!4v1638888888888!5m2!1sen!2sin"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen={true}
                                loading="lazy"
                                className="grayscale hover:grayscale-0 transition-all duration-500"
                            ></iframe>
                        </div>
                        <div className="p-8 text-left">
                            <h3 className="text-2xl font-bold mb-4">Nirmala Multispeciality Hospital</h3>
                            <div className="space-y-4">
                                <div className="flex items-start gap-4">
                                    <div className="bg-primary/10 p-3 rounded-full text-primary h-12 w-12 flex items-center justify-center shrink-0">
                                        <MapPin className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-slate-900">Address</p>
                                        <p className="text-slate-600">Rajesh Pilot Chowk, Garhi Bolni Road, Rewari, Haryana</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="bg-primary/10 p-3 rounded-full text-primary h-12 w-12 flex items-center justify-center shrink-0">
                                        <Phone className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-slate-900">Phone</p>
                                        <p className="text-slate-600">971-971-7567, 9090-9797-59</p>
                                    </div>
                                </div>
                            </div>
                            <div className="mt-8">
                                <Button className="w-full" asChild>
                                    <Link href="https://maps.google.com" target="_blank">Get Directions</Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
