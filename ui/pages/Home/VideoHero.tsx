import { VideoControl,VideoColumn, VideoFrame,RoundButton,Polygon } from "@/ui/styles/Home/VideoHero";

function VideoHero(){
    return(
      
          <VideoColumn>
                <VideoFrame>
                    <video
                    autoPlay
                    controls={false}
                    src="/16162766_3840_2160_60fps.mp4"
                    />
                </VideoFrame>
                <VideoControl>
                    <RoundButton>
                        <Polygon className="mt-0.5 ms-0.5 md:w-5.5 md:h-5.5" />
                    </RoundButton>
                </VideoControl>
            </VideoColumn>
    )
}

export default VideoHero