import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface DepartmentCardProps {
    title: string;
    icon: LucideIcon;
    description: string;
}

export function DepartmentCard({ title, icon: Icon, description }: DepartmentCardProps) {
    return (
        <Card className="group hover:border-primary/50 hover:shadow-lg transition-all duration-300 cursor-pointer h-full">
            <CardContent className="p-6 flex flex-col items-start h-full">
                <div className="p-3 bg-primary/5 rounded-xl text-primary mb-4 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors">{title}</h3>
                <p className="text-sm text-slate-500 mb-6 flex-grow leading-relaxed">
                    {description}
                </p>
                <div className="flex items-center text-sm font-semibold text-primary group-hover:translate-x-1 transition-transform">
                    Learn More <ArrowRight className="w-4 h-4 ml-1" />
                </div>
            </CardContent>
        </Card>
    );
}
