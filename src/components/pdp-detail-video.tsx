"use client";

import { useEffect, useRef } from "react";

/** Wall 212 planting guide. Download and play only once the frame is near the viewport. */
export function PdpDetailVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const play = () => {
      video.preload = "auto";
      const pending = video.play();
      if (pending) pending.catch(() => {});
    };
    const pause = () => {
      video.pause();
    };

    if (typeof IntersectionObserver === "undefined") {
      play();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) play();
          else pause();
        }
      },
      { rootMargin: "240px 0px", threshold: 0.2 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      className="pdp-detail-video"
      muted
      loop
      playsInline
      preload="none"
      poster="/videos/wall212-guide-poster.jpg"
      width={1080}
      height={600}
    >
      <source src="/videos/wall212-guide.mp4" type="video/mp4" />
    </video>
  );
}
