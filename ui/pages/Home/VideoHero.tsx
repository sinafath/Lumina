"use client";

import { Video, VideoProvider,VideoPlayButton } from "@/ui/components/Video";
import { VideoControl, VideoColumn, VideoFrame } from "@/ui/styles/Home/VideoHero";

function VideoHero() {
    return (
        <VideoProvider>
            <VideoColumn>
                <VideoFrame>
                    <Video
                        src="/16162766_3840_2160_60fps.mp4"
                        className="w-full h-full object-cover"
                    />
                </VideoFrame>
                <VideoControl>
                    <VideoPlayButton />
                </VideoControl>
            </VideoColumn>
        </VideoProvider>
    );
}

export default VideoHero;