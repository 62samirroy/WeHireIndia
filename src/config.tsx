
// --- Type Definitions ---

import { TrendingUp, DollarSign, BookOpen, Handshake, Clock, CheckCircle, Briefcase, Cpu, Layout, Globe } from "lucide-react";

export interface Benefit {
    icon: React.ElementType;
    title: string;
    description: string;
}

export interface JobListing {
    id: number;
    category: string;
    title: string;
    icon: React.ElementType;
    location: string;
    description: string;
    details: string[];
    experience: string;
    salary: string;
    compensation: string;
    qualification: string;
    locations: string[];
}

// --- Configuration Data ---
export const PRIMARY_COLOR_HEX = "#0065FF";
export const PRIMARY_HOVER_COLOR_HEX = "#0057E0";

export const PRIMARY_BG_CLASS = "bg-[#0065FF]";
export const PRIMARY_HOVER_BG_CLASS = "hover:bg-[#0057E0]";
export const PRIMARY_TEXT_CLASS = "text-[#0065FF]";
export const PRIMARY_HOVER_TEXT_CLASS = "hover:text-[#0057E0]";
export const PRIMARY_BORDER_CLASS = "border-[#0065FF]";
export const PRIMARY_RING_CLASS = "ring-[#0065FF]";

export const LOGO_URL = "/dev/phonelab/web/Original_Logo_SVG_Blue.png";
export  const BANNER_URL = "/dev/phonelab/web/62ae4437-c637-47bc-a77f-831e7437980c.jpg";
export const videoUrl = "/dev/phonelab/web/68dbdb41db39d_SonaliBendre_Horizontal.mp4";
export const placeholderPoster = "https://placehold.co/1280x720/1f2937/ffffff?text=Loading+Brand+Video";

export const BENEFITS: Benefit[] = [
    { icon: TrendingUp, title: "Career Growth & Stability", description: "Structured career progression and long-term stability for dedicated employees." },
    { icon: DollarSign, title: "Competitive Salary & Incentives", description: "Earn a competitive salary with performance-based bonuses and commissions." },
    { icon: BookOpen, title: "Hands-On Training", description: "Stay updated with the latest technologies through our in-depth training programs." },
    { icon: Handshake, title: "Supportive Environment", description: "Be part of a dynamic team that values professionalism, teamwork, and innovation." },
    { icon: Clock, title: "Work-Life Balance", description: "Enjoy scheduled breaks and a weekly day off." },
    { icon: CheckCircle, title: "Real-World Experience", description: "Gain valuable experience and career advancement opportunities across all roles." },
];

export const JOB_LISTINGS: JobListing[] = [
    {
        id: 1,
        title: "Basic Mobile Repair Technician",
        icon: Briefcase,
        location: "West Bengal, Full Time",
        category: "Mobile Repair",
        description: "Responsible for diagnosing and repairing common smartphone issues. No prior experience required—training provided!",
        details: [
            "Diagnose and repair mobile devices, including battery and display replacements.",
            "Fix charging port and microphone issues.",
            "Perform basic water damage restoration.",
            "Ensure high-quality repairs and customer satisfaction.",
            "Maintain tools and workspace efficiently."
        ],
        experience: "Training Provided (1 Year Minimum Experience for full role)",
        salary: "₹10,920 – ₹15,600+",
        compensation: "Basic Salary, plus ₹10/jobsheet and a 1% commission on the total monthly invoice (excluding service charges).",
        qualification: "Madhyamik Pass (10th Standard)",
        locations: ["Medinipur City", "Belda City", "Temathani City"],
    },
    {
        id: 2,
        title: "Advanced Repair Technician (L3/Chip Level)",
        icon: Cpu,
        category: "Mobile Repair",
        location: "West Bengal, Full Time",
        description: "Handle complex mobile repairs, including motherboard issues, IC replacements, and micro-soldering.",
        details: [
            "Perform micro-soldering and complex component replacements (IC, charging chips).",
            "Troubleshoot deep-level software and network issues.",
            "Diagnose and resolve short-circuit and component failures on the PCB.",
            "Maintain accurate repair documentation and inventory of advanced parts."
        ],
        experience: "2+ years in Chip-Level Mobile Repair",
        salary: "₹18,000 – ₹28,000+",
        compensation: "Higher Basic Salary, plus project bonuses and performance incentives based on repair complexity and success rate.",
        qualification: "Higher Secondary (12th Standard) or ITI/Diploma in Electronics",
        locations: ["Kolkata HQ", "Medinipur City (Specialist Unit)"],
    },
    {
        id: 3,
        title: "Store Manager",
        icon: Layout,
        category: "Retail",
        location: "West Bengal, Full Time",
        description: "Oversee daily operations, inventory, sales, and customer service for a Crack Point location.",
        details: [
            "Manage and motivate a team of repair technicians and front-of-house staff.",
            "Ensure outstanding customer service and resolution of complex issues.",
            "Monitor sales targets, inventory levels, and order logistics.",
            "Handle local marketing initiatives and maintain store appearance/compliance."
        ],
        experience: "2+ years in Retail/Service Management",
        salary: "₹25,000 – ₹40,000+",
        compensation: "Fixed Salary, plus a significant performance-based bonus based on store revenue and customer satisfaction scores.",
        qualification: "Undergraduate Degree (any discipline)",
        locations: ["All Major City Locations"],
    },
    {
        id: 4,
        title: "Brand Marketing Specialist",
        icon: Globe,
        category: "Marketing",
        location: "West Bengal, Full Time (Hybrid)",
        description: "Drive brand growth through strategic campaigns, social media management, and local promotions.",
        details: [
            "Develop and execute local and digital marketing campaigns (banners, leaflets, social media).",
            "Analyze market trends and competitor activities to inform strategy.",
            "Manage social media accounts and content creation.",
            "Collaborate with the sales team to generate leads and drive foot traffic."
        ],
        experience: "2+ years in Marketing or Communications",
        salary: "₹16,000 – ₹26,000+",
        compensation: "Fixed Salary, with bonuses tied to campaign performance metrics (e.g., brand reach, lead generation).",
        qualification: "Undergraduate/Postgraduate Degree in Marketing/Communication",
        locations: ["Kolkata HQ (Hybrid)"],
    },
];

export const FAQS = [
    {
        question: "What is the application process?",
        answer: "You can apply online through the dedicated job page, or visit our office to submit your application. The process includes an initial screening call and a technical interview via Google Meet.",
    },
    {
        question: "What are the work hours and days off?",
        answer: "Employees typically work a 12-hour shift (8:30 AM – 8:30 PM) with one scheduled weekly day off. Breaks include 1-hour lunch and two 30-minute snack breaks.",
    },
    {
        question: "Is training provided for technical roles?",
        answer: "Yes, for the Basic Technician role, we provide an optional training program (1 to 30 days) including accommodation and meals. Salaries are not applicable during the training period.",
    },
];