export interface Experience {
  id: string;
  organization: string;
  role: string;
  type: string;
  period: string;
  description: string;
  highlights: string[];
  color: string;
  logo: string;
}

export const experiences: Experience[] = [
  {
    id: "mlsc",
    organization: "Microsoft Learn Student Chapter",
    role: "Core Member",
    type: "Student Organization",
    period: "2024 – Present",
    description:
      "Leading initiatives at the Microsoft Learn Student Chapter at TIET, driving technical outreach, event management, and community growth.",
    highlights: [
      "Organized workshops and hackathons reaching 500+ students",
      "Managed social media outreach and marketing campaigns",
      "Coordinated cross-functional teams for flagship events",
      "Contributed to technical content creation and curriculum design",
      "Built partnerships with industry professionals for mentorship programs",
    ],
    color: "#0078D4",
    logo: "M",
  },
  {
    id: "gssoc",
    organization: "GirlScript Summer of Code",
    role: "Contributor",
    type: "Open Source Program",
    period: "2024",
    description:
      "Selected as a contributor for GirlScript Summer of Code on the AI & Open Source track, contributing to multiple repositories.",
    highlights: [
      "Contributed to AI/ML open source repositories",
      "Collaborated with global developer community",
      "Reviewed and merged pull requests for junior contributors",
      "Implemented new features and fixed critical bugs",
    ],
    color: "#FF6B6B",
    logo: "G",
  },
  {
    id: "helix",
    organization: "Helix",
    role: "Core Member",
    type: "Student Organization",
    period: "2024 – Present",
    description:
      "Core member of the Marketing Team at Helix, driving brand strategy, content creation, and audience engagement initiatives.",
    highlights: [
      "Developed and executed marketing campaigns for technical events",
      "Created compelling visual content and copy",
      "Analyzed campaign metrics and optimized strategies",
      "Collaborated with design and tech teams for cohesive branding",
    ],
    color: "#CA2851",
    logo: "H",
  },
  {
    id: "owasp",
    organization: "OWASP TIET",
    role: "Executive Member",
    type: "Security Community",
    period: "2024 – Present",
    description:
      "Executive member of OWASP TIET chapter, advancing cybersecurity awareness, education, and ethical hacking culture on campus.",
    highlights: [
      "Organized CTF (Capture The Flag) competitions",
      "Conducted security awareness workshops",
      "Contributed to vulnerability research projects",
      "Mentored juniors on web security fundamentals",
    ],
    color: "#FF6766",
    logo: "O",
  },
  {
    id: "lead",
    organization: "LEAD Society",
    role: "Member",
    type: "Leadership Development",
    period: "2024 – Present",
    description:
      "Active member of LEAD Society, participating in leadership development programs, community service, and personal growth initiatives.",
    highlights: [
      "Participated in leadership development workshops",
      "Engaged in community service projects",
      "Built cross-disciplinary professional network",
    ],
    color: "#FFB173",
    logo: "L",
  },
];
