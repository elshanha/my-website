export interface Skill {
    name: string;
    category: "Languages" | "Frameworks" | "Tools" | "Databases";
}

export const skills: Skill[] = [
    // Languages
    { name: "Python", category: "Languages" },
    { name: "TypeScript", category: "Languages" },
    { name: "Kotlin", category: "Languages" },

    // Frameworks
    { name: "Astro", category: "Frameworks" },
    { name: "Tailwind CSS", category: "Frameworks" },
    { name: "Android SDK", category: "Frameworks" },

    // Tools
    { name: "Git & GitHub", category: "Tools" },
    { name: "Docker", category: "Tools" },
    { name: "Kubernetes", category: "Tools" },

    // Databases
    { name: "PostgreSQL", category: "Databases" },
    { name: "SQLite", category: "Databases" },
];