"use client";

import { useVideo } from "@/ui/components/Video";
import RoundButton from "./RoundButton";
import { Polygon } from "../Icons";

function VideoPlayButton() {
    const { toggle } = useVideo();

    return (
        <RoundButton onClick={toggle} aria-label="Play or pause video">
            <Polygon className="mt-0.5 ms-0.5 md:w-5.5 md:h-5.5" />
        </RoundButton>
    );
}

export default VideoPlayButton;