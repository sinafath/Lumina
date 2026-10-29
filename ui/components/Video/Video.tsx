"use client";

import { useVideo } from "./VideoContext";
import type { ComponentProps } from "react";

type VideoProps = ComponentProps<"video">;

function Video({
  autoPlay = true,
  muted = true,
  loop = true,
  playsInline = true,
  controls = false,
  className,
  ...props
}: VideoProps) {
  const { videoRef } = useVideo();

  return (
    <video
      ref={videoRef}
      autoPlay={autoPlay}
      muted={muted}
      loop={loop}
      playsInline={playsInline}
      controls={controls}
      className={className}
      {...props}
    />
  );
}

export default Video;
