import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-slate-50">
            <Navbar />

            <section className="bg-primary py-24 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-black/20" />
                <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">Contact Us</h1>
                    <p className="text-primary-100 text-lg max-w-2xl mx-auto">
                        We are here to help. Reach out to us for appointments or queries.
                    </p>
                </div>
            </section>

            <section className="py-20">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid lg:grid-cols-2 gap-12">

                        {/* Contact Form */}
                        <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100">
                            <h2 className="text-2xl font-bold font-heading mb-6 text-slate-900">Send us a Message</h2>
                            <form className="space-y-6">
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label htmlFor="name" className="text-sm font-medium text-slate-700">Full Name</label>
                                        <Input id="name" placeholder="John Doe" />
                                    </div>
                                    <div className="space-y-2">
                                        <label htmlFor="phone" className="text-sm font-medium text-slate-700">Phone Number</label>
                                        <Input id="phone" placeholder="+91 9999999999" type="tel" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="email" className="text-sm font-medium text-slate-700">Email Address (Optional)</label>
                                    <Input id="email" placeholder="john@example.com" type="email" />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="message" className="text-sm font-medium text-slate-700">Reason for Appointment / Message</label>
                                    <Textarea id="message" placeholder="Describe your query..." className="min-h-[120px]" />
                                </div>
                                <Button type="submit" size="lg" className="w-full">Send Message</Button>
                            </form>
                        </div>

                        {/* Contact Info */}
                        <div className="space-y-8">
                            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                                <h3 className="text-xl font-bold font-heading mb-4 text-slate-900">Contact Information</h3>
                                <div className="space-y-4">
                                    <div className="flex items-start gap-4">
                                        <div className="bg-primary/10 p-3 rounded-full text-primary shrink-0">
                                            <MapPin className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-slate-900">Address</p>
                                            <p className="text-slate-600">Rajesh Pilot Chowk, Garhi Bolni Road, Rewari, Haryana</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <div className="bg-primary/10 p-3 rounded-full text-primary shrink-0">
                                            <Phone className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-slate-900">Phone</p>
                                            <p className="text-slate-600">971-971-7567</p>
                                            <p className="text-slate-600">9090-9797-59</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <div className="bg-primary/10 p-3 rounded-full text-primary shrink-0">
                                            <Mail className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-slate-900">Email</p>
                                            <p className="text-slate-600">info@nirmalahospital.com</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-gradient-to-r from-primary to-secondary p-8 rounded-2xl text-white shadow-lg">
                                <div className="flex items-center gap-4 mb-4">
                                    <Clock className="w-8 h-8" />
                                    <h3 className="text-xl font-bold font-heading">OPD Timings</h3>
                                </div>
                                <ul className="space-y-4">
                                    <li className="flex justify-between items-center border-b border-white/20 pb-2">
                                        <span>Morning</span>
                                        <span className="font-bold">09:00 AM – 02:00 PM</span>
                                    </li>
                                    <li className="flex justify-between items-center border-b border-white/20 pb-2">
                                        <span>Evening</span>
                                        <span className="font-bold">05:00 PM – 07:00 PM</span>
                                    </li>
                                    <li className="pt-2 text-sm bg-white/10 p-2 rounded-lg mt-2">
                                        <span className="font-bold text-yellow-300">Tuesday Special:</span> Orthopedic Consultation + Lab & Medicines Discount
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Map Section */}
            <section className="h-[400px] w-full bg-slate-200">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1578.432658145108!2d76.6115!3d28.2435!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDE0JzM2LjYiTiA3NsKwMzYnNDEuNCJF!5e0!3m2!1sen!2sin!4v1638888888888!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={true}
                    loading="lazy"
                    className="w-full h-full grayscale hover:grayscale-0 transition-all duration-500"
                ></iframe>
            </section>

            <Footer />
        </main>
    );
}
