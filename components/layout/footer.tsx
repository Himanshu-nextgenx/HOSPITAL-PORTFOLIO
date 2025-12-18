import Link from "next/link";
import { Phone, MapPin, Mail, Clock, Facebook, Instagram, Twitter } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-slate-900 text-white pt-16 pb-8">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div>
                        <div className="flex items-center gap-2 mb-6">
                            <div className="bg-white text-slate-900 p-2 rounded-lg">
                                <span className="font-bold text-xl">N</span>
                            </div>
                            <h2 className="text-xl font-bold">Nirmala Hospital</h2>
                        </div>
                        <p className="text-slate-400 mb-6 leading-relaxed">
                            Providing world-class healthcare with a compassionate touch. Our multispeciality center is dedicated to mother & child care, trauma, and critical care.
                        </p>
                        <div className="flex gap-4">
                            <Link href="#" className="bg-slate-800 p-2 rounded-full hover:bg-primary transition-colors">
                                <Facebook className="w-5 h-5" />
                            </Link>
                            <Link href="#" className="bg-slate-800 p-2 rounded-full hover:bg-primary transition-colors">
                                <Instagram className="w-5 h-5" />
                            </Link>
                            <Link href="#" className="bg-slate-800 p-2 rounded-full hover:bg-primary transition-colors">
                                <Twitter className="w-5 h-5" />
                            </Link>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold mb-6 text-primary-100">Quick Links</h3>
                        <ul className="space-y-4">
                            <li><Link href="/about" className="text-slate-400 hover:text-white transition-colors">About Us</Link></li>
                            <li><Link href="/doctors" className="text-slate-400 hover:text-white transition-colors">Our Doctors</Link></li>
                            <li><Link href="/departments" className="text-slate-400 hover:text-white transition-colors">Departments</Link></li>
                            <li><Link href="/facilities" className="text-slate-400 hover:text-white transition-colors">Facilities</Link></li>
                            <li><Link href="/contact" className="text-slate-400 hover:text-white transition-colors">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-lg font-semibold mb-6 text-primary-100">Contact Us</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-primary shrink-0 mt-1" />
                                <span className="text-slate-400">Rajesh Pilot Chowk, Garhi Bolni Road, Rewari, Haryana</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="w-5 h-5 text-primary shrink-0" />
                                <span className="text-slate-400">971-971-7567, 9090-9797-59</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="w-5 h-5 text-primary shrink-0" />
                                <span className="text-slate-400">info@nirmalahospital.com</span>
                            </li>
                        </ul>
                    </div>

                    {/* Timings */}
                    <div>
                        <h3 className="text-lg font-semibold mb-6 text-primary-100">OPD Hours</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <Clock className="w-5 h-5 text-primary shrink-0 mt-1" />
                                <div>
                                    <p className="text-white font-medium">Morning</p>
                                    <p className="text-slate-400">09:00 AM – 02:00 PM</p>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <Clock className="w-5 h-5 text-primary shrink-0 mt-1" />
                                <div>
                                    <p className="text-white font-medium">Evening</p>
                                    <p className="text-slate-400">05:00 PM – 07:00 PM</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-slate-800 pt-8 text-center text-slate-500 text-sm">
                    <p>© {new Date().getFullYear()} Nirmala Multispeciality Hospital. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
