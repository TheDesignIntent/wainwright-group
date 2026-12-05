import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { getSite, getVideos } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Videos",
  description:
    "Home tours and Austin real estate notes from Kat Wainwright’s YouTube channel, @austintxhomes.",
  path: "/videos",
});

export default async function VideosPage() {
  const [site, videos] = await Promise.all([getSite(), getVideos()]);

  return (
    <>
      <PageIntro
        eyebrow="Videos"
        title="Tours, and the occasional hello."
        lede={`Latest from ${site.youtube.handle}. Add another video by dropping a JSON file in content/videos.`}
      />
      <div className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
        <p className="mb-8">
          <a
            href={site.youtube.url}
            className="text-ink underline decoration-clay underline-offset-4"
            target="_blank"
            rel="noopener noreferrer"
          >
            Open {site.youtube.handle} on YouTube
          </a>
        </p>
        {videos.length === 0 ? (
          <p className="text-muted-foreground">
            No videos yet. Add a JSON file under content/videos.
          </p>
        ) : (
          <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {videos.map((video) => (
              <li key={video.slug}>
                <Link href={`/videos/${video.slug}`} className="group block">
                  <div className="relative aspect-video overflow-hidden rounded-md bg-sand">
                    <Image
                      src={video.thumbnail}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 360px, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <h2 className="mt-3 font-serif text-2xl leading-snug text-ink group-hover:underline">
                    {video.title}
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {video.duration}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
