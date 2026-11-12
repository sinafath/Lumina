"use client";

import { useVideo } from "./VideoContext";
import type { ComponentProps } from "react";

type VideoProps = Omit<ComponentProps<"video">, "src"> & { src: string };

function Video({
  autoPlay = true,
  muted = true,
  loop = true,
  playsInline = true,
  controls = false,
  src,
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
    >
      <source src={`${src}.webm`} type="video/webm" />
      <source src={`${src}.mp4`} type="video/mp4" />
    </video>
  );
}

export default Video;
