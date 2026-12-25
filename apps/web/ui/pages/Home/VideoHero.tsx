
import { Video, VideoProvider, VideoPlayButton } from "@/web/ui/features/Video";
import { VideoControl, VideoColumn, VideoFrame } from "@/web/ui/styles/Home/VideoHero";

function VideoHero() {
    return (
        <VideoProvider>
            <VideoColumn>
                <VideoFrame>
                    <Video
                        poster="/poster.avif"
                        src="/16162766 3840 2160 60Fps"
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