import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { VideoPlayer } from "@/components/video-player";
import { getVideo, getVideos } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const videos = await getVideos();
  return videos.map((video) => ({ slug: video.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const video = await getVideo(slug);
  if (!video) return { title: "Video" };
  return pageMetadata({
    title: video.title,
    description: video.description,
    path: `/videos/${video.slug}`,
  });
}

export default async function VideoPage({ params }: Props) {
  const { slug } = await params;
  const video = await getVideo(slug);
  if (!video) notFound();
  const watchUrl = `https://www.youtube.com/watch?v=${video.youtubeId}`;

  return (
    <article className="mx-auto max-w-4xl px-5 py-12 sm:py-16">
      <p className="text-sm text-muted-foreground">{video.duration}</p>
      <h1 className="mt-3 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
        {video.title}
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
        {video.description}
      </p>
      <div className="mt-8 overflow-hidden rounded-md">
        <VideoPlayer
          youtubeId={video.youtubeId}
          title={video.title}
          thumbnail={video.thumbnail}
        />
      </div>
      <p className="mt-4 text-sm">
        <a
          href={watchUrl}
          className="text-ink underline decoration-clay underline-offset-4"
          target="_blank"
          rel="noopener noreferrer"
        >
          Watch on YouTube
        </a>
      </p>
      <p className="mt-10">
        <Link
          href="/videos"
          className="text-sm text-ink underline decoration-clay underline-offset-4"
        >
          All videos
        </Link>
      </p>
    </article>
  );
}
