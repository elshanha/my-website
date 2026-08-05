export interface Project {
    title: string;
    description: string;
    link: string;
    tags: string[];
}

export const projects: Project[] = [
    {
        title: "Shiftnoc App",
        description:
            "A comprehensive Android application for managing work patterns, shifts, and calendar events efficiently.",
        link: "https://play.google.com/store/apps/details?id=com.elshan.shiftnoc",
        tags: ["Android", "Kotlin", "Mobile"],
    },
    {
        title: "Weather Data Pipeline",
        description:
            "A basic ETL pipeline for collecting, transforming, and processing weather data.",
        link: "https://github.com/elshanhsynv/weather-pipeline",
        tags: ["Python", "Data Analytics", "ETL"],
    },
    {
        title: "Personal Website",
        description:
            "The personal website you're currently viewing, built with Astro and Tailwind CSS.",
        link: "https://github.com/elshanhsynv/my-website",
        tags: ["Astro", "Tailwind CSS", "Web Development"],
    },
    {
        title: "My Tab",
        description:
            "A new tab extension for Chrome (Brave and etc.)",
        link: "https://github.com/elshanhsynv/mytab",
        tags: ["TypeScript", "Tailwind CSS", "Web Development"],
    },
];