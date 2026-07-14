export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  problem: string;
  solution: string;
  features: string[];
  challenges: string[];
  lessons: string[];
  tech: string[];
  architecture: string;
  github?: string;
  live?: string;
  color: string;
  accentColor: string;
  year: string;
  status: string;
  images: string[];
}

export const projects: Project[] = [
  {
    id: "decision-support-system",
    title: "Decision Support System",
    subtitle: "Smart Opportunity Evaluator",
    description:
      "A platform that helps students evaluate internships, competitions, certifications, and learning opportunities using weighted decision-making algorithms.",
    longDescription:
      "The Decision Support System (DSS) is a full-stack web application designed to eliminate decision paralysis for students when faced with multiple opportunities. By applying weighted multi-criteria decision analysis (MCDA), the system quantifies qualitative factors like skill alignment, time commitment, and career relevance into actionable scores.",
    problem:
      "Students face an overwhelming number of opportunities—internships, hackathons, certifications, courses—but lack structured frameworks to evaluate them objectively. Most decisions are made on gut feeling, leading to suboptimal choices and missed growth opportunities.",
    solution:
      "DSS provides a structured evaluation framework where users define custom criteria weights, input opportunity attributes, and receive ranked recommendations with transparent reasoning. The system learns from historical decisions to refine future suggestions.",
    features: [
      "Weighted multi-criteria decision analysis engine",
      "Custom evaluation frameworks per opportunity type",
      "Visual comparison dashboards with radar charts",
      "Historical decision tracking and analytics",
      "Collaborative evaluation with peer insights",
      "Export decisions as PDF reports",
    ],
    challenges: [
      "Designing an intuitive UI for complex weight configuration without overwhelming users",
      "Normalizing diverse data types into a unified scoring system",
      "Ensuring the algorithm remains explainable and not a black box",
      "Building real-time collaborative features with WebSocket connections",
    ],
    lessons: [
      "Simplicity in UX masks complexity in logic—invest heavily in both",
      "Users trust systems more when they understand the reasoning",
      "MCDA algorithms are powerful but require careful normalization",
    ],
    tech: ["React", "Python", "FastAPI", "MongoDB", "Node.js", "Chart.js"],
    architecture:
      "React SPA frontend communicates with a FastAPI backend that runs the MCDA engine. MongoDB stores decision histories, user profiles, and opportunity data. A Node.js microservice handles real-time collaboration via WebSockets.",
    github: "https://github.com/anukritisrivastava810-source",
    color: "#CA2851",
    accentColor: "#FF6766",
    year: "2024",
    status: "In Progress",
    images: [],
  },
  {
    id: "lights-out",
    title: "Lights Out",
    subtitle: "Classic Puzzle Reimagined",
    description:
      "Classic web implementation of the Lights Out puzzle game with responsive gameplay, smooth animations, and intelligent solve-assist features.",
    longDescription:
      "Lights Out is a faithful recreation of the classic Tiger Electronics puzzle game from 1995. The player is presented with a grid of lights, some of which are on. Clicking a light toggles it and its orthogonal neighbors. The goal is to turn all lights off. This web implementation adds modern UI polish, multiple difficulty levels, and an optional hint system powered by Gaussian elimination.",
    problem:
      "The original Lights Out game had no digital counterpart that felt modern, responsive, and educational. Existing web versions lacked visual polish and didn't explain the mathematical underpinning of the puzzle.",
    solution:
      "Built a pixel-perfect, responsive game with smooth CSS animations, a mathematical hint engine using linear algebra over GF(2), and a step-by-step tutorial mode that teaches players the strategy behind optimal solutions.",
    features: [
      "5×5, 7×7, and 9×9 grid variants",
      "Animated light toggle with glow effects",
      "Optimal solution finder using Gaussian elimination over GF(2)",
      "Step-count tracker and personal best records",
      "Dark mode with neon aesthetics",
      "Fully keyboard accessible",
    ],
    challenges: [
      "Implementing Gaussian elimination mod 2 efficiently in JavaScript",
      "Creating smooth CSS animations without layout thrashing",
      "Making the game enjoyable across touch and mouse input",
    ],
    lessons: [
      "Mathematics can make games more interesting when surfaced elegantly",
      "Accessibility and aesthetics are not mutually exclusive",
      "CSS Grid and custom properties are incredibly powerful for game UIs",
    ],
    tech: ["HTML", "CSS", "JavaScript", "Linear Algebra", "GF(2)"],
    architecture:
      "Pure vanilla web app—no dependencies. The game state is managed as a flat typed array. The solver uses a precomputed null space for O(1) solution lookup after an initial O(n³) setup.",
    github: "https://github.com/anukritisrivastava810-source",
    color: "#FF6766",
    accentColor: "#FFB173",
    year: "2024",
    status: "Completed",
    images: [],
  },
  {
    id: "sample-project",
    title: "Coming Soon",
    subtitle: "Next Big Thing",
    description:
      "Sample Text — An upcoming project currently in the ideation and planning phase. Watch this space.",
    longDescription:
      "This project is currently being designed and architected. It will push the boundaries of what's possible with modern web technologies. Stay tuned for a reveal that will redefine expectations.",
    problem: "Sample Text — Exploring a real-world problem space.",
    solution: "Sample Text — An innovative approach is being developed.",
    features: [
      "Sample Feature 1",
      "Sample Feature 2",
      "Sample Feature 3",
      "Sample Feature 4",
    ],
    challenges: [
      "Sample Challenge 1",
      "Sample Challenge 2",
      "Sample Challenge 3",
    ],
    lessons: ["Sample Lesson 1", "Sample Lesson 2"],
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Docker"],
    architecture: "Sample Text — Architecture is being designed.",
    github: "https://github.com/anukritisrivastava810-source",
    color: "#FFB173",
    accentColor: "#FFE3B3",
    year: "2025",
    status: "Planning",
    images: [],
  },
];
