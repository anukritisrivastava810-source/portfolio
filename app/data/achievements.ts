export interface Achievement {
  id: string;
  title: string;
  organization: string;
  description: string;
  year: string;
  icon: string;
  color: string;
  badge?: string;
}

export const achievements: Achievement[] = [
  {
    id: "cisco-cybersecurity",
    title: "Cisco Junior Cybersecurity Badge",
    organization: "Cisco Networking Academy",
    description:
      "Earned the Cisco Junior Cybersecurity Analyst badge, demonstrating proficiency in threat analysis, network security, and security operations fundamentals.",
    year: "2024",
    icon: "🛡️",
    color: "#00BCEB",
    badge: "Cisco",
  },
  {
    id: "gssoc-selection",
    title: "GirlScript Summer of Code",
    organization: "GirlScript Foundation",
    description:
      "Selected from thousands of applicants to contribute to open-source projects on the AI & Open Source track in one of India's largest open-source programs.",
    year: "2024",
    icon: "🌟",
    color: "#FF6B6B",
    badge: "Selected",
  },
  {
    id: "class-x",
    title: "96.4% in Class X",
    organization: "CBSE Board Examinations",
    description:
      "Achieved an exceptional 96.4% in CBSE Class X board examinations, demonstrating academic excellence and disciplined approach to learning.",
    year: "2022",
    icon: "🎓",
    color: "#CA2851",
    badge: "96.4%",
  },
  {
    id: "jee-main",
    title: "95.5 Percentile in JEE Main",
    organization: "National Testing Agency",
    description:
      "Secured 95.5 percentile in JEE Main, placing in the top 4.5% of approximately 1.2 million engineering aspirants across India.",
    year: "2023",
    icon: "🏆",
    color: "#FFB173",
    badge: "95.5%ile",
  },
  {
    id: "coming-soon",
    title: "More Coming Soon",
    organization: "Future Achievements",
    description:
      "Currently competing in hackathons, contributing to open source, and pursuing new certifications. Watch this space.",
    year: "2025",
    icon: "🚀",
    color: "#FF6766",
    badge: "Soon",
  },
];

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  link?: string;
  color: string;
  icon: string;
}

export const certifications: Certification[] = [
  {
    id: "cisco-cybersec",
    title: "Junior Cybersecurity Analyst",
    issuer: "Cisco Networking Academy",
    date: "2024",
    color: "#00BCEB",
    icon: "🛡️",
  },
  {
    id: "sample-cert-1",
    title: "Sample Certification",
    issuer: "Sample Issuing Organization",
    date: "2024",
    color: "#CA2851",
    icon: "📜",
  },
  {
    id: "sample-cert-2",
    title: "Sample Certification",
    issuer: "Sample Issuing Organization",
    date: "2024",
    color: "#FF6766",
    icon: "🏅",
  },
];
