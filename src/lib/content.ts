import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import type {
  AboutPage,
  Cause,
  Guide,
  Listing,
  ListingPhoto,
  Partner,
  Post,
  Service,
  Site,
  Testimonial,
  Video,
} from "@/lib/types";

const contentRoot = path.join(process.cwd(), "content");

async function readJson<T>(file: string): Promise<T> {
  const raw = await fs.readFile(path.join(contentRoot, file), "utf8");
  return JSON.parse(raw) as T;
}

function requireString(
  data: Record<string, unknown>,
  key: string,
  file: string,
): string {
  const value = data[key];
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  if (typeof value !== "string" || value.trim() === "") {
    throw new Error(`${file}: "${key}" must be a non-empty string`);
  }
  return value;
}

function requireNumber(
  data: Record<string, unknown>,
  key: string,
  file: string,
): number {
  const value = data[key];
  if (typeof value !== "number" || Number.isNaN(value)) {
    throw new Error(`${file}: "${key}" must be a number`);
  }
  return value;
}

async function readEntries(
  directory: string,
): Promise<{ slug: string; data: Record<string, unknown>; body: string }[]> {
  const full = path.join(contentRoot, directory);
  let names: string[] = [];
  try {
    names = await fs.readdir(full);
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code;
    if (code === "ENOENT") return [];
    throw error;
  }

  const files = names.filter(
    (name) => name.endsWith(".json") || name.endsWith(".md"),
  );

  return Promise.all(
    files.map(async (name) => {
      const slug = name.replace(/\.(json|md)$/, "");
      const raw = await fs.readFile(path.join(full, name), "utf8");
      if (name.endsWith(".json")) {
        return {
          slug,
          data: JSON.parse(raw) as Record<string, unknown>,
          body: "",
        };
      }
      const parsed = matter(raw);
      return {
        slug,
        data: parsed.data as Record<string, unknown>,
        body: parsed.content.trim(),
      };
    }),
  );
}

function parseListing(slug: string, data: Record<string, unknown>): Listing {
  const file = `listings/${slug}`;
  const photosRaw = data.photos;
  if (!Array.isArray(photosRaw)) {
    throw new Error(`${file}: "photos" must be an array`);
  }
  const photos: ListingPhoto[] = photosRaw.map((photo, index) => {
    if (!photo || typeof photo !== "object") {
      throw new Error(`${file}: photo ${index + 1} is invalid`);
    }
    const item = photo as Record<string, unknown>;
    return {
      src: requireString(item, "src", file),
      alt: requireString(item, "alt", file),
    };
  });
  const price = data.price === null ? null : requireNumber(data, "price", file);
  const acres = data.acres === null ? null : requireNumber(data, "acres", file);
  const videoUrl =
    typeof data.videoUrl === "string" && data.videoUrl.trim()
      ? data.videoUrl
      : undefined;

  return {
    slug,
    address: requireString(data, "address", file),
    city: requireString(data, "city", file),
    state: requireString(data, "state", file),
    price,
    beds: requireNumber(data, "beds", file),
    baths: requireNumber(data, "baths", file),
    sqft: requireNumber(data, "sqft", file),
    acres,
    status: requireString(data, "status", file),
    videoUrl,
    photos,
    summary: requireString(data, "summary", file),
    description: requireString(data, "description", file),
  };
}

async function loadListings(): Promise<Listing[]> {
  const entries = await readEntries("listings");
  return entries
    .map((entry) => parseListing(entry.slug, entry.data))
    .sort((a, b) => a.address.localeCompare(b.address));
}

async function loadGuides(): Promise<Guide[]> {
  const entries = await readEntries("guides");
  return entries
    .map((entry) => {
      const file = `guides/${entry.slug}`;
      return {
        slug: entry.slug,
        title: requireString(entry.data, "title", file),
        area: requireString(entry.data, "area", file),
        excerpt: requireString(entry.data, "excerpt", file),
        body: entry.body,
      };
    })
    .sort((a, b) => a.title.localeCompare(b.title));
}

async function loadPosts(): Promise<Post[]> {
  const entries = await readEntries("posts");
  return entries
    .map((entry) => {
      const file = `posts/${entry.slug}`;
      return {
        slug: entry.slug,
        title: requireString(entry.data, "title", file),
        date: requireString(entry.data, "date", file),
        excerpt: requireString(entry.data, "excerpt", file),
        body: entry.body,
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

async function loadVideos(): Promise<Video[]> {
  const entries = await readEntries("videos");
  return entries
    .map((entry) => {
      const file = `videos/${entry.slug}`;
      return {
        slug: entry.slug,
        title: requireString(entry.data, "title", file),
        youtubeId: requireString(entry.data, "youtubeId", file),
        date: requireString(entry.data, "date", file),
        duration: requireString(entry.data, "duration", file),
        thumbnail: requireString(entry.data, "thumbnail", file),
        description: requireString(entry.data, "description", file),
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
}

export async function getSite(): Promise<Site> {
  "use cache";
  return readJson<Site>("site.json");
}

export async function getAbout(): Promise<AboutPage> {
  "use cache";
  return readJson<AboutPage>("about.json");
}

export async function getPartners(): Promise<Partner[]> {
  "use cache";
  return readJson<Partner[]>("partners.json");
}

export async function getServices(): Promise<Service[]> {
  "use cache";
  return readJson<Service[]>("services.json");
}

export async function getTestimonials(): Promise<Testimonial[]> {
  "use cache";
  return readJson<Testimonial[]>("testimonials.json");
}

export async function getCauses(): Promise<Cause[]> {
  "use cache";
  return readJson<Cause[]>("causes.json");
}

export async function getListings(): Promise<Listing[]> {
  "use cache";
  return loadListings();
}

export async function getListing(slug: string): Promise<Listing | undefined> {
  "use cache";
  const listings = await loadListings();
  return listings.find((listing) => listing.slug === slug);
}

export async function getGuides(): Promise<Guide[]> {
  "use cache";
  return loadGuides();
}

export async function getGuide(slug: string): Promise<Guide | undefined> {
  "use cache";
  const guides = await loadGuides();
  return guides.find((guide) => guide.slug === slug);
}

export async function getPosts(): Promise<Post[]> {
  "use cache";
  return loadPosts();
}

export async function getPost(slug: string): Promise<Post | undefined> {
  "use cache";
  const posts = await loadPosts();
  return posts.find((post) => post.slug === slug);
}

export async function getVideos(): Promise<Video[]> {
  "use cache";
  return loadVideos();
}

export async function getVideo(slug: string): Promise<Video | undefined> {
  "use cache";
  const videos = await loadVideos();
  return videos.find((video) => video.slug === slug);
}
