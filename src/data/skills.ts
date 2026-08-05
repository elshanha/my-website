export interface Skill {
    name: string;
    category: "Languages" | "Frameworks" | "Tools" | "Databases";
}

export const skills: Skill[] = [
    // Languages
    { name: "Python", category: "Languages" },
    { name: "SQL", category: "Languages" },
    { name: "TypeScript", category: "Languages" },
    { name: "Kotlin", category: "Languages" },

    // Frameworks
    { name: "FastAPI", category: "Frameworks" },
    { name: "React", category: "Frameworks" },
    { name: "Jetpack Compose", category: "Frameworks" },
    { name: "Tailwind CSS", category: "Frameworks" },

    // Tools
    { name: "Git & GitHub", category: "Tools" },
    { name: "Docker", category: "Tools" },
    { name: "Kubernetes", category: "Tools" },
    { name: "Linux", category: "Tools" },
    { name: "Grafana", category: "Tools" },
    { name: "Zabbix", category: "Tools" },
    { name: "Power BI", category: "Tools" },

    // Databases
    { name: "PostgreSQL", category: "Databases" },
    { name: "SQLite", category: "Databases" },
    { name: "DuckDB", category: "Databases" },
];