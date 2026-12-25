import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { getAllPosts, getBlogCategories } from "@/lib/wordpress";
import { openJobs } from "@/data/careers";
import { gatedVideos } from "@/data/videos";

// Rebuilt at most once an hour, so new blog posts appear without a redeploy.
export const revalidate = 3600;

const STATIC_PAGES: Array<{ path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }> = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/our-services", priority: 0.9, changeFrequency: "monthly" },
    { path: "/solutions", priority: 0.9, changeFrequency: "monthly" },
    { path: "/technology", priority: 0.8, changeFrequency: "monthly" },
    { path: "/convrs-ai", priority: 0.8, changeFrequency: "monthly" },
    { path: "/intentpulse", priority: 0.8, changeFrequency: "monthly" },
    { path: "/how-we-work", priority: 0.8, changeFrequency: "monthly" },
    { path: "/trust-and-compliance", priority: 0.6, changeFrequency: "monthly" },
    { path: "/resources", priority: 0.7, changeFrequency: "weekly" },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" },
    { path: "/case-study", priority: 0.8, changeFrequency: "weekly" },
    { path: "/white-papers", priority: 0.7, changeFrequency: "weekly" },
    { path: "/blogs", priority: 0.8, changeFrequency: "daily" },
    { path: "/contact-us", priority: 0.7, changeFrequency: "yearly" },
    { path: "/careers", priority: 0.5, changeFrequency: "weekly" },
    { path: "/privacy-policy", priority: 0.2, changeFrequency: "yearly" },
    { path: "/cookie-policy", priority: 0.2, changeFrequency: "yearly" },
    { path: "/terms-and-conditions", priority: 0.2, changeFrequency: "yearly" },
    { path: "/do-not-sell-my-information", priority: 0.2, changeFrequency: "yearly" },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const now = new Date();
    const entries: MetadataRoute.Sitemap = STATIC_PAGES.map((p) => ({
        url: `${SITE_URL}${p.path === "/" ? "" : p.path}`,
        lastModified: now,
        changeFrequency: p.changeFrequency,
        priority: p.priority,
    }));

    // Every WordPress post (blogs, case studies and white papers all live at /blogs/<slug>).
    const first = await getAllPosts(100, 1);
    const posts = [...first.posts];
    for (let page = 2; page <= Math.min(first.totalPages, 20); page++) {
        posts.push(...(await getAllPosts(100, page)).posts);
    }
    for (const post of posts) {
        entries.push({
            url: `${SITE_URL}/blogs/${post.slug}`,
            lastModified: new Date(post.modified || post.date),
            changeFrequency: "monthly",
            priority: 0.6,
        });
    }

    for (const c of await getBlogCategories()) {
        if (c.count > 0) {
            entries.push({ url: `${SITE_URL}/blogs/category/${c.slug}`, lastModified: now, changeFrequency: "weekly", priority: 0.4 });
        }
    }

    for (const job of openJobs()) {
        entries.push({ url: `${SITE_URL}/careers/${job.slug}`, lastModified: now, changeFrequency: "weekly", priority: 0.4 });
    }

    for (const v of gatedVideos) {
        entries.push({ url: `${SITE_URL}/watch/${v.slug}`, lastModified: now, changeFrequency: "yearly", priority: 0.3 });
    }

    return entries;
}
