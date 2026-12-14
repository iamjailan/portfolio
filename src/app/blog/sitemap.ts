import { DATA } from "@/data/resume";
import { allPosts } from "content-collections";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return allPosts.map((post) => {
    const slug = post._meta.path.replace(/\.mdx$/, "");

    return {
      url: new URL(`/blog/${slug}`, DATA.url).toString(),
      lastModified: post.updatedAt ?? post.publishedAt,
      changeFrequency: "monthly",
      priority: 0.7,
    };
  });
}
