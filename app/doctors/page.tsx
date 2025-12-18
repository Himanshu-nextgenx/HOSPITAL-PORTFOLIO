import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { DoctorCard } from "@/components/doctor-card";
import { doctors } from "@/lib/data";

export default function DoctorsPage() {
    return (
        <main className="min-h-screen bg-slate-50">
            <Navbar />

            <section className="bg-primary py-24 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-black/20" />
                <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">Our Doctors</h1>
                    <p className="text-primary-100 text-lg max-w-2xl mx-auto">
                        Meet our team of highly qualified and experienced specialists.
                    </p>
                </div>
            </section>

            <section className="py-20">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {doctors.map((doctor, index) => (
                            <DoctorCard key={index} {...doctor} delay={index * 0.05} />
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
