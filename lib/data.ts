import {
    Stethoscope,
    HeartPulse,
    Baby,
    Activity,
    Bone,
    Eye,
    Brain,
    Syringe,
    UserPlus
} from "lucide-react";

export const doctors = [
    {
        id: 1,
        name: "Dr. Ravi Yadav",
        qualification: "MBBS, MD (Internal Medicine), Fellowship in Diabetology (FIDM)",
        specialty: "ICU & Critical Care Specialist",
        image: "/doctors/ravi-yadav.jpg" // Placeholder path
    },
    {
        id: 2,
        name: "Dr. Jyoti Yadav",
        qualification: "MBBS, MS (Obst & Gynae), Fellowship in Minimal Access Surgery (FMAS)",
        specialty: "Obstetrics & Gynecology",
        image: "/doctors/jyoti-yadav.jpg"
    },
    {
        id: 3,
        name: "Dr. Kavish Yadav",
        qualification: "MBBS, MS Ortho",
        specialty: "Orthopedics",
        image: "/doctors/kavish-yadav.jpg"
    },
    {
        id: 4,
        name: "Dr. Pallavi Yadav",
        qualification: "MBBS, MD Pediatrics",
        specialty: "Pediatrics",
        image: "/doctors/pallavi-yadav.jpg"
    },
    {
        id: 5,
        name: "Dr. Ashok Gupta",
        qualification: "MBBS, MS, MCh (Urology)",
        specialty: "Urology",
        image: "/doctors/ashok-gupta.jpg"
    },
    {
        id: 6,
        name: "Dr. Pradeep Yadav",
        qualification: "MBBS, MS, FMAS",
        specialty: "General Surgery",
        image: "/doctors/pradeep-yadav.jpg"
    },
    {
        id: 7,
        name: "Dr. Khushbu Sharma",
        qualification: "BPT, HSCPT",
        specialty: "Physiotherapist",
        image: "/doctors/khushbu-sharma.jpg"
    },
    {
        id: 8,
        name: "Dr. Abhishek Yadav",
        qualification: "BAMS, RMO",
        specialty: "Resident Medical Officer",
        image: "/doctors/abhishek-yadav.jpg"
    },
];

export const departments = [
    {
        title: "General Medicine",
        icon: Stethoscope,
        description: "Comprehensive care for adult diseases, diagnosis, and treatment.",
        slug: "general-medicine"
    },
    {
        title: "General Surgery",
        icon: Activity,
        description: "Advanced surgical procedures with minimal invasive techniques.",
        slug: "general-surgery"
    },
    {
        title: "ICU & Trauma",
        icon: HeartPulse,
        description: "24x7 Critical care unit with ventilators and trauma management.",
        slug: "icu-trauma"
    },
    {
        title: "Obstetrics & Gynecology",
        icon: Baby,
        description: "Complete women's health care, maternity, and delivery services.",
        slug: "obs-gynae"
    },
    {
        title: "Pediatrics",
        icon: UserPlus,
        description: "Specialized care for infants, children, and adolescents.",
        slug: "pediatrics"
    },
    {
        title: "Orthopedics",
        icon: Bone,
        description: "Treatment for bones, joints, ligaments, and musculoskeletal issues.",
        slug: "orthopedics"
    },
    {
        title: "Urology",
        icon: Activity,
        description: "Diagnosis and treatment of urinary tract and reproductive health.",
        slug: "urology"
    },
    {
        title: "Neurology",
        icon: Brain,
        description: "Expert care for disorders of the nervous system.",
        slug: "neurology"
    },
    {
        title: "Anesthesia",
        icon: Syringe,
        description: "Safe and effective anesthesia for all surgical procedures.",
        slug: "anesthesia"
    },
    {
        title: "Eye Department",
        icon: Eye,
        description: "Comprehensive eye exams and vision care.",
        slug: "eye-department"
    }
];

export const facilities = [
    "24x7 ICU with Ventilator & BiPAP",
    "24x7 Lab, Ambulance & Medical Store",
    "Normal & High Risk Delivery",
    "Advanced Operation Theatre",
    "Joint Replacement",
    "Digital X-Ray, ECG, TMT",
    "Snake bite & poison treatment",
    "Thyroid, Diabetes, BP treatment"
];
