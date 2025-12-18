import Image from "next/image";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";

interface DoctorCardProps {
    name: string;
    qualification: string;
    specialty: string;
    image?: string;
    delay?: number;
}

export function DoctorCard({ name, qualification, specialty, image, delay = 0 }: DoctorCardProps) {
    return (
        <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300 border-slate-100 dark:border-slate-800">
            <div className="relative h-64 overflow-hidden bg-slate-100">
                {image ? (
                    <Image
                        src={image}
                        alt={name}
                        fill
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex items-center justify-center h-full bg-slate-200 text-slate-400">
                        {/* Placeholder for doctor image */}
                        <svg className="w-20 h-20" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" />
                        </svg>
                    </div>
                )}
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            <CardHeader className="text-center pb-2">
                <h3 className="font-bold text-lg text-slate-900 group-hover:text-primary transition-colors">{name}</h3>
                <p className="text-xs font-medium text-primary uppercase tracking-wide">{specialty}</p>
            </CardHeader>
            <CardContent className="text-center pb-4">
                <p className="text-sm text-slate-500 line-clamp-2 min-h-[40px]">{qualification}</p>
            </CardContent>
            <CardFooter className="justify-center pb-6">
                <Button size="sm" variant="secondary" className="w-full group-hover:bg-primary group-hover:text-white transition-colors">
                    <Calendar className="w-4 h-4 mr-2" />
                    Book Visit
                </Button>
            </CardFooter>
        </Card>
    );
}
