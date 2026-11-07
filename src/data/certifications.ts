import { Terminal, Palette, Layers, Globe, Network } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  organization: string;
  completedDate?: string;
  duration?: string;
  badge?: string;
  credentialType: string;
  description: string;
  skills: string[];
  icon: LucideIcon;
  color: string;
  certificateUrl: string;
}

export const certificationsData: Certification[] = [
  {
    id: "nptel-joy-of-computing-python",
    title: "The Joy of Computing Using Python",
    issuer: "NPTEL, IIT Madras",
    organization: "NPTEL, IIT Madras",
    completedDate: "Jul – Oct 2026",
    duration: "12 Weeks",
    credentialType: "Elite + Gold Certificate",
    badge: "Elite + Gold",
    description: "Algorithmic thinking, data structures, recursion, cryptography, and Python programming.",
    skills: ["Python", "Algorithms", "Data Structures"],
    icon: Terminal,
    color: "from-amber-400 to-yellow-500",
    certificateUrl: "https://nptel.ac.in/verify/NOC-T5X5-X6FT-GR15B",
  },
  {
    id: "google-ux-design",
    title: "Google UX Design",
    issuer: "Coursera (Google)",
    organization: "Google",
    credentialType: "Professional Certificate",
    badge: "Professional Certificate",
    description: "UX research, wireframing, high-fidelity prototyping in Figma, and usability testing.",
    skills: ["Figma", "UX Research", "Prototyping"],
    icon: Palette,
    color: "from-blue-500 to-indigo-600",
    certificateUrl: "https://www.coursera.org/account/accomplishments/specialization/UG76G2ZNVH8Q?utm_source=android&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=s12n",
  },
  {
    id: "meta-full-stack-developer",
    title: "Meta Full Stack Developer Specialization",
    issuer: "Coursera (Meta)",
    organization: "Meta",
    completedDate: "Nov 2025",
    credentialType: "Coursera Specialization Certificate",
    badge: "Specialization",
    description: "Full stack web development with React, Python, Django, REST APIs, and databases.",
    skills: ["React", "Python", "Django", "APIs"],
    icon: Layers,
    color: "from-sky-500 to-blue-600",
    certificateUrl: "https://www.coursera.org/account/accomplishments/specialization/C8VDSDR7K2VA?utm_source=android&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=s12n",
  },
  {
    id: "isoc-deploying-computer-networks",
    title: "Designing & Deploying Computer Networks with Bootcamp",
    issuer: "Internet Society (ISOC)",
    organization: "Internet Society",
    credentialType: "ISOC Bootcamp Certificate",
    badge: "Bootcamp",
    description: "Network architecture design, IP subnetting, routing deployments, and infrastructure operations.",
    skills: ["Network Design", "IP Addressing", "Routing"],
    icon: Globe,
    color: "from-amber-400 to-orange-500",
    certificateUrl: "https://certificates.isoc.org/3803383a-4a87-4e89-a876-4867232a0b7c#acc.UyJfVSre",
  },
  {
    id: "demystifying-networking",
    title: "Demystifying Networking",
    issuer: "NPTEL",
    organization: "NPTEL, IIT Bombay",
    credentialType: "NPTEL Certificate",
    badge: "NPTEL Certified",
    description: "Core networking concepts, packet switching, OSI & TCP/IP layered architecture, and protocols.",
    skills: ["Networking", "TCP/IP", "Protocols"],
    icon: Network,
    color: "from-emerald-400 to-teal-500",
    certificateUrl: "https://archive.nptel.ac.in/content/noc/NOC23/SEM2/Ecertificates/106/noc23-cs124/Course/NPTEL23CS124S2534371110011985.pdf",
  },
];
