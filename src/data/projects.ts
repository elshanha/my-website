export interface Project {
    title: string;
    description: string;
    link: string;
    tags: string[];
}

export const projects: Project[] = [
    {
        title: 'Shiftnoc App',
        description: 'Shiftnoc is a comprehensive app designed to help users manage their work patterns, shifts, and calendar events efficiently.',
        link: 'https://play.google.com/store/apps/details?id=com.elshan.shiftnoc',
        tags: ['Android', 'Kotlin', 'Mobile'],
    },
    {
        title: 'Weather data pipeline',
        description: 'Basic ETL pipeline example',
        link: 'https://github.com/elshanha/weather-pipeline',
        tags: ['Python', 'Data Analytics', 'ETL'],
    },
    {
        title: 'Personal Website',
        description: 'The very website you are on now, built with Astro and Tailwind CSS.',
        link: 'https://github.com/elshanha/my-website',
        tags: ['Astro', 'Tailwind CSS', 'Web Dev'],
    },
];