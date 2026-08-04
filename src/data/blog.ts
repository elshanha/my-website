import type { MarkdownInstance } from "astro";

export interface BlogFrontmatter {
    title: string;
    description: string;
    pubDate: string;
    image: {
        url: string;
        alt: string;
    };
    author: string;
    tags: string[];
    readingTime: string;
}

export type BlogPost = MarkdownInstance<BlogFrontmatter>;

const posts = Object.values(
    import.meta.glob<BlogPost>("../pages/blog/*.md", {
        eager: true,
    }),
);

export const blogPosts = posts.sort(
    (a, b) =>
        new Date(b.frontmatter.pubDate).valueOf() -
        new Date(a.frontmatter.pubDate).valueOf(),
);

export const latestPosts = blogPosts.slice(0, 2);