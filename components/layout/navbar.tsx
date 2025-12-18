"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "About", href: "/about" },
        { name: "Doctors", href: "/doctors" },
        { name: "Departments", href: "/departments" },
        { name: "Facilities", href: "/facilities" },
        { name: "Contact", href: "/contact" },
    ];

    return (
        <nav
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
                scrolled
                    ? "bg-white/80 backdrop-blur-md shadow-sm border-gray-100 py-3"
                    : "bg-white/50 backdrop-blur-sm border-transparent py-5"
            )}
        >
            <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="bg-primary text-white p-2 rounded-lg group-hover:bg-primary/90 transition-colors">
                        <span className="font-bold text-xl">N</span>
                    </div>
                    <div>
                        <h1 className="text-xl font-bold text-gray-900 leading-none">
                            Nirmala
                        </h1>
                        <p className="text-xs text-primary font-medium tracking-wide">
                            Multispeciality Hospital
                        </p>
                    </div>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    <div className="flex gap-6">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-sm font-medium text-gray-600 hover:text-primary transition-colors"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>
                    <div className="flex items-center gap-3">
                        <Button variant="outline" size="sm" className="hidden lg:flex" asChild>
                            <Link href="tel:+919719717567">
                                <Phone className="w-4 h-4 mr-2" />
                                Emergency
                            </Link>
                        </Button>
                        <Button size="sm" className="shadow-lg shadow-primary/25" asChild>
                            <Link href="/contact">
                                <Calendar className="w-4 h-4 mr-2" />
                                Book Appointment
                            </Link>
                        </Button>
                    </div>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden p-2 text-gray-600 hover:text-primary transition-colors"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white border-b shadow-lg overflow-hidden"
                    >
                        <div className="flex flex-col p-4 gap-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="text-base font-medium text-gray-800 hover:text-primary py-2 border-b border-gray-50 last:border-0"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <div className="flex flex-col gap-3 mt-2">
                                <Button variant="outline" className="w-full justify-start" asChild>
                                    <Link href="tel:+919719717567">
                                        <Phone className="w-4 h-4 mr-2" />
                                        Emergency: 971-971-7567
                                    </Link>
                                </Button>
                                <Button className="w-full justify-start shadow-md shadow-primary/20" asChild>
                                    <Link href="/contact">
                                        <Calendar className="w-4 h-4 mr-2" />
                                        Book Appointment
                                    </Link>
                                </Button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
