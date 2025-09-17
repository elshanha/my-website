export interface Skill {
    name: string;
    category: 'Languages' | 'Frameworks' | 'Tools' | 'Databases';
}

export const skills: Skill[] = [
    { name: 'Python', category: 'Languages' },
    { name: 'TypeScript', category: 'Languages' },
    { name: 'Kotlin', category: 'Languages' },
    { name: 'Astro', category: 'Frameworks' },
    { name: 'Tailwind CSS', category: 'Frameworks' },
    { name: 'Android SDK', category: 'Frameworks' },
    { name: 'Git & GitHub', category: 'Tools' },
    { name: 'Docker', category: 'Tools' },
    { name: 'Kubernetes', category: 'Tools' },
    { name: 'PostgreSQL', category: 'Databases' },
    { name: 'SQLite', category: 'Databases' },
];