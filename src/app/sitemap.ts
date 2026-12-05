import type { MetadataRoute } from "next";
import { getGuides, getListings, getPosts, getVideos } from "@/lib/content";
import { absoluteUrl } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [listings, guides, posts, videos] = await Promise.all([
    getListings(),
    getGuides(),
    getPosts(),
    getVideos(),
  ]);

  const staticPaths = [
    "/",
    "/about",
    "/partners",
    "/listings",
    "/guides",
    "/blog",
    "/videos",
    "/contact",
    "/compliance/iabs",
  ];

  return [
    ...staticPaths.map((path) => ({ url: absoluteUrl(path) })),
    ...listings.map((listing) => ({
      url: absoluteUrl(`/listings/${listing.slug}`),
    })),
    ...guides.map((guide) => ({ url: absoluteUrl(`/guides/${guide.slug}`) })),
    ...posts.map((post) => ({
      url: absoluteUrl(`/blog/${post.slug}`),
      lastModified: post.date,
    })),
    ...videos.map((video) => ({
      url: absoluteUrl(`/videos/${video.slug}`),
      lastModified: video.date,
    })),
  ];
}
