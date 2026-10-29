"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";

type VideoContextValue = {
  videoRef: RefObject<HTMLVideoElement | null>;
  toggle: () => void;
  togglePlay: () => void;
  isPlaying: boolean;
};

const VideoContext = createContext<VideoContextValue | undefined>(undefined);

function useVideo() {
  const context = useContext(VideoContext);
  if (!context) {
    throw new Error("useVideo must be used within a VideoProvider");
  }
  return context;
}

const useVideoContext = useVideo;

function VideoProvider({ children }: { children: ReactNode }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const toggle = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, []);

  const togglePlay = toggle;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.defaultMuted = true;
    video.muted = true;
    video.play().catch(() => {});

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    video.addEventListener("play", handlePlay);
    video.addEventListener("pause", handlePause);

    return () => {
      video.removeEventListener("play", handlePlay);
      video.removeEventListener("pause", handlePause);
    };
  }, []);

  return (
    <VideoContext.Provider
      value={{
        videoRef,
        toggle,
        togglePlay,
        isPlaying,
      }}
    >
      {children}
    </VideoContext.Provider>
  );
}

export { VideoContext, useVideo, useVideoContext };
export default VideoProvider;
