"use client";

import { useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { cn } from "@/lib/utils";

type ProjectVideoProps = {
  videoUrl: string;
  posterUrl: string;
  title: string;
  playLabel: string;
  pauseLabel: string;
  muteLabel: string;
  unmuteLabel: string;
};

export function ProjectVideo({
  videoUrl,
  posterUrl,
  title,
  playLabel,
  pauseLabel,
  muteLabel,
  unmuteLabel,
}: ProjectVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(0);

  const startPlayback = async () => {
    setStarted(true);
    requestAnimationFrame(async () => {
      try {
        await videoRef.current?.play();
        setPaused(false);
      } catch {
        setPaused(true);
      }
    });
  };

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setPaused(false);
    } else {
      video.pause();
      setPaused(true);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  };

  const seek = (event: React.MouseEvent<HTMLDivElement>) => {
    const video = videoRef.current;
    if (!video || !video.duration) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const ratio = (event.clientX - rect.left) / rect.width;
    video.currentTime = Math.min(Math.max(ratio, 0), 1) * video.duration;
  };

  return (
    <div className="group/video relative aspect-video w-full overflow-hidden rounded-xl border bg-black shadow-lg">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={posterUrl}
        alt={title}
        className={cn(
          "absolute inset-0 h-full w-full object-cover transition-opacity duration-500",
          started ? "pointer-events-none opacity-0" : "opacity-100",
        )}
      />

      {started && (
        <video
          ref={videoRef}
          loop
          playsInline
          muted={muted}
          autoPlay
          onClick={togglePlayback}
          onTimeUpdate={(e) => {
            const v = e.currentTarget;
            if (v.duration) setProgress((v.currentTime / v.duration) * 100);
          }}
          className="absolute inset-0 h-full w-full cursor-pointer object-contain"
        >
          <source src={videoUrl} type="video/mp4" />
        </video>
      )}

      {!started ? (
        <button
          type="button"
          onClick={startPlayback}
          aria-label={playLabel}
          className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black/25 transition-colors duration-300 hover:bg-black/40"
        >
          <span className="relative flex size-20 items-center justify-center">
            <span className="absolute inset-0 animate-ping rounded-full bg-primary/30 [animation-duration:2.2s]" />
            <span className="relative flex size-20 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-2xl shadow-primary/40 ring-4 ring-white/20 transition-transform duration-300 group-hover/video:scale-110">
              <Play className="ms-1 size-8 fill-current" />
            </span>
          </span>
          <span className="rounded-full bg-black/65 px-4 py-1.5 text-xs font-semibold tracking-wide text-white backdrop-blur-md">
            {playLabel}
          </span>
        </button>
      ) : (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-4 pt-10 pb-3 opacity-0 transition-opacity duration-300 group-hover/video:opacity-100 focus-within:opacity-100">
          <div
            onClick={seek}
            className="pointer-events-auto mb-3 h-1.5 w-full cursor-pointer overflow-hidden rounded-full bg-white/20"
          >
            <div
              className="h-full rounded-full bg-primary transition-[width] duration-150"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="pointer-events-auto flex items-center gap-2">
            <button
              type="button"
              onClick={togglePlayback}
              aria-label={paused ? playLabel : pauseLabel}
              className="flex size-8 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-primary"
            >
              {paused ? (
                <Play className="ms-0.5 size-4 fill-current" />
              ) : (
                <Pause className="size-4 fill-current" />
              )}
            </button>
            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? unmuteLabel : muteLabel}
              className="flex size-8 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-primary"
            >
              {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
