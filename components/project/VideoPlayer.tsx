"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Play } from "lucide-react";

/**
 * A demo recording that costs nothing until someone asks for it. The page
 * loads a still frame; the video file is fetched only after Play is pressed.
 * The recordings in /public/videos are over 50 MB each, so this matters.
 */
export default function VideoPlayer({
  src,
  poster,
  width,
  height,
  duration,
  label,
}: {
  src: string;
  poster: string;
  width: number;
  height: number;
  duration: string;
  label: string;
}) {
  const [started, setStarted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <div className="frame">
      <div className="frame__bar">
        <div className="frame__path">
          <b>{label}</b>
        </div>
        <span>{duration}</span>
      </div>
      <div className="player" style={{ aspectRatio: `${width} / ${height}` }}>
        {started ? (
          <video
            ref={videoRef}
            src={src}
            poster={poster}
            controls
            autoPlay
            playsInline
            preload="metadata"
            aria-label={label}
          />
        ) : (
          <>
            <Image
              className="player__poster"
              src={poster}
              alt={`Still frame from the recording: ${label}`}
              width={width}
              height={height}
              sizes="(max-width: 1020px) 100vw, 1200px"
            />
            <span className="player__scrim" aria-hidden="true" />
            <button type="button" className="player__btn" onClick={() => setStarted(true)}>
              <Play aria-hidden="true" fill="currentColor" />
              Play the recording, {duration}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
