"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ChevronRight, Phone, Clock, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function Hero() {
    return (
        <section className="relative pt-24 lg:pt-32 pb-20 overflow-hidden bg-slate-50">

            {/* Background Decor */}
            <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent rounded-l-full blur-3xl" />
            <div className="absolute bottom-0 left-0 -z-10 w-1/3 h-2/3 bg-gradient-to-t from-secondary/5 to-transparent rounded-tr-full blur-3xl opacity-60" />

            <div className="container mx-auto px-4 md:px-6">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">

                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="flex flex-col gap-6"
                    >
                        <div className="flex items-center gap-2">
                            <Badge variant="secondary" className="px-3 py-1 text-sm rounded-full animate-fade-in">
                                <ShieldCheck className="w-3 h-3 mr-1" /> Best Critical Care
                            </Badge>
                            <Badge variant="outline" className="px-3 py-1 text-sm rounded-full bg-white border-primary/20 text-primary">
                                <Clock className="w-3 h-3 mr-1" /> 24x7 Emergency
                            </Badge>
                        </div>

                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-slate-900 leading-[1.15]">
                            World-Class Healthcare <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                                For Your Family
                            </span>
                        </h1>

                        <p className="text-lg text-slate-600 leading-relaxed max-w-xl">
                            Nirmala Multispeciality Hospital provides advanced medical care with a compassionate touch.
                            Specializing in Mother & Child Care, ICU, Trauma, and Critical Care.
                        </p>

                        <div className="flex flex-wrap gap-4 pt-2">
                            <Button size="lg" className="rounded-full px-8 shadow-lg shadow-primary/25 h-12 text-base" asChild>
                                <Link href="/contact">Book Appointment</Link>
                            </Button>
                            <Button size="lg" variant="outline" className="rounded-full px-8 h-12 text-base border-slate-300 hover:bg-white hover:text-primary transition-colors" asChild>
                                <Link href="tel:+919719717567">
                                    <Phone className="w-5 h-5 mr-2" /> Emergency Call
                                </Link>
                            </Button>
                        </div>

                        <div className="grid grid-cols-3 gap-6 pt-8 border-t border-slate-200 mt-4">
                            <div>
                                <h4 className="font-bold text-2xl text-slate-900">15+</h4>
                                <p className="text-sm text-slate-500">Expert Doctors</p>
                            </div>
                            <div>
                                <h4 className="font-bold text-2xl text-slate-900">24/7</h4>
                                <p className="text-sm text-slate-500">Emergency</p>
                            </div>
                            <div>
                                <h4 className="font-bold text-2xl text-slate-900">10k+</h4>
                                <p className="text-sm text-slate-500">Happy Patients</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Hero Image */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative"
                    >
                        {/* Main Image Container */}
                        <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] bg-slate-200">
                            {/* Use the generate_image tool to create a placeholder or just use a placeholder */}
                            <Image
                                src="https://placehold.co/1200x800?text=Hospital+Building"
                                alt="Nirmala Hospital Building"
                                fill
                                className="object-cover"
                                placeholder="blur"
                                blurDataURL="data:image/jpeg;base64,..."
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent mix-blend-overlay" />
                        </div>

                        {/* Floating Card 1 */}
                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.6, duration: 0.5 }}
                            className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl border border-slate-100 flex items-center gap-3 max-w-[200px]"
                        >
                            <div className="bg-green-100 p-2 rounded-full text-green-600">
                                <ShieldCheck className="w-6 h-6" />
                            </div>
                            <div>
                                <p className="font-bold text-sm text-slate-900">Ayushman Bharat</p>
                                <p className="text-xs text-green-600 font-medium">Verified</p>
                            </div>
                        </motion.div>

                        {/* Floating Card 2 */}
                        <motion.div
                            initial={{ y: -20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.8, duration: 0.5 }}
                            className="absolute -top-6 -right-6 bg-white p-4 rounded-xl shadow-xl border border-slate-100 flex items-center gap-3"
                        >
                            <div className="bg-blue-100 p-2 rounded-full text-blue-600">
                                <Clock className="w-6 h-6" />
                            </div>
                            <div>
                                <p className="font-bold text-sm text-slate-900">Opening Hours</p>
                                <p className="text-xs text-slate-500">24 Hours Open</p>
                            </div>
                        </motion.div>

                    </motion.div>
                </div>
            </div>
        </section>
    );
}
