"use client";

import Image from "next/image";
import { useState } from "react";

export function VideoPlayer({
  youtubeId,
  title,
  thumbnail,
}: {
  youtubeId: string;
  title: string;
  thumbnail: string;
}) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <iframe
        className="aspect-video w-full bg-cedar"
        src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      className="group relative block aspect-video w-full overflow-hidden bg-cedar text-left"
    >
      <Image
        src={thumbnail}
        alt=""
        fill
        sizes="(min-width: 1024px) 720px, 100vw"
        className="object-cover"
      />
      <span className="absolute inset-0 bg-cedar/20 transition group-hover:bg-cedar/30" />
      <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-paper px-4 py-2 text-sm font-medium text-ink">
        <PlayIcon />
        Play video
      </span>
      <span className="sr-only">Play {title}</span>
    </button>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true">
      <path d="M4 2.5v11l10-5.5L4 2.5Z" fill="currentColor" />
    </svg>
  );
}
