"use client";

import { useVideo } from "@/ui/features/Video";
import RoundButton from "./RoundButton";
import { Polygon } from "../../components/Icons";

function VideoPlayButton() {
    const { toggle, isPlaying } = useVideo();
    return (
        <RoundButton onClick={toggle} ariaLabel={isPlaying ? "Pause video" : "Play video"}>
            {isPlaying ? (
                <svg
                    className="w-2.5 h-2.5 md:w-3.5 md:h-3.5"
                    viewBox="0 0 10 10"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <rect x="1.5" y="1" width="2" height="8" rx="1" fill="#D9D9D9"  />
                    <rect x="6.5" y="1" width="2" height="8" rx="1" fill="#D9D9D9"  />
                </svg>
            ) : (
                <Polygon className="mt-0.4 ms-0.5 md:w-[.9rem] md:h-[.9rem]" />
            )}
        </RoundButton>
    );
}

export default VideoPlayButton;