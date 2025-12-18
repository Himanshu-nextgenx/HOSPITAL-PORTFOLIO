import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Truck, MonitorCheck, Bed, Activity } from "lucide-react";
import { facilities } from "@/lib/data";

export default function FacilitiesPage() {
    return (
        <main className="min-h-screen bg-slate-50">
            <Navbar />

            <section className="bg-primary py-24 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-black/20" />
                <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">Our Facilities</h1>
                    <p className="text-primary-100 text-lg max-w-2xl mx-auto">
                        State-of-the-art infrastructure and 24x7 services for your care.
                    </p>
                </div>
            </section>

            <section className="py-20">
                <div className="container mx-auto px-4 md:px-6">
                    {/* Highlights Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 text-center">
                            <div className="bg-red-50 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                                <Truck className="w-8 h-8 text-red-500" />
                            </div>
                            <h3 className="font-bold text-lg mb-2">24x7 Ambulance</h3>
                            <p className="text-slate-500 text-sm">Emergency transport available round the clock.</p>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 text-center">
                            <div className="bg-blue-50 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                                <Bed className="w-8 h-8 text-blue-500" />
                            </div>
                            <h3 className="font-bold text-lg mb-2">Advanced ICU</h3>
                            <p className="text-slate-500 text-sm">Vital support with Ventilators & BiPAP.</p>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 text-center">
                            <div className="bg-green-50 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                                <MonitorCheck className="w-8 h-8 text-green-500" />
                            </div>
                            <h3 className="font-bold text-lg mb-2">Modern Lab</h3>
                            <p className="text-slate-500 text-sm">Accurate diagnostics and testing center.</p>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 text-center">
                            <div className="bg-purple-50 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                                <Activity className="w-8 h-8 text-purple-500" />
                            </div>
                            <h3 className="font-bold text-lg mb-2">OT Complex</h3>
                            <p className="text-slate-500 text-sm">Sterile and advanced operation theatres.</p>
                        </div>
                    </div>

                    {/* Detailed List */}
                    <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-slate-100">
                        <h2 className="text-2xl font-bold font-heading mb-8 border-b pb-4">Comprehensive Services</h2>
                        <div className="grid md:grid-cols-2 gap-x-12 gap-y-6">
                            {facilities.map((fac, index) => (
                                <div key={index} className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors">
                                    <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
                                    <span className="text-lg text-slate-700 font-medium">{fac}</span>
                                </div>
                            ))}
                            {/* Additional dummy facilities to fill the page */}
                            <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors">
                                <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
                                <span className="text-lg text-slate-700 font-medium">Physiotherapy Center</span>
                            </div>
                            <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors">
                                <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
                                <span className="text-lg text-slate-700 font-medium">Dietary Services</span>
                            </div>
                            <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors">
                                <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
                                <span className="text-lg text-slate-700 font-medium">Vaccination Center</span>
                            </div>
                            <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors">
                                <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
                                <span className="text-lg text-slate-700 font-medium">Private & General Wards</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
