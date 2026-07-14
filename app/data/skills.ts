export interface Skill {
  name: string;
  icon: string;
  color: string;
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming",
    skills: [
      { name: "Python", icon: "🐍", color: "#3776AB" },
      { name: "Dart", icon: "🎯", color: "#00B4AB" },
      { name: "JavaScript", icon: "⚡", color: "#F7DF1E" },
      { name: "C++", icon: "⚙️", color: "#00599C" },
    ],
  },
  {
    title: "Frontend",
    skills: [
      { name: "React", icon: "⚛️", color: "#61DAFB" },
      { name: "Next.js", icon: "▲", color: "#FFFFFF" },
      { name: "HTML", icon: "🌐", color: "#E34F26" },
      { name: "CSS", icon: "🎨", color: "#1572B6" },
      { name: "Tailwind", icon: "💨", color: "#06B6D4" },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "FastAPI", icon: "🚀", color: "#009688" },
      { name: "Node.js", icon: "🟢", color: "#339933" },
    ],
  },
  {
    title: "Databases",
    skills: [
      { name: "MongoDB", icon: "🍃", color: "#47A248" },
      { name: "PostgreSQL", icon: "🐘", color: "#4169E1" },
      { name: "MySQL", icon: "🗄️", color: "#4479A1" },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", icon: "🔀", color: "#F05032" },
      { name: "GitHub", icon: "🐙", color: "#FFFFFF" },
      { name: "Docker", icon: "🐳", color: "#2496ED" },
      { name: "VS Code", icon: "💻", color: "#007ACC" },
      { name: "Flutter", icon: "📱", color: "#02569B" },
      { name: "AutoCAD", icon: "📐", color: "#E51837" },
    ],
  },
];
