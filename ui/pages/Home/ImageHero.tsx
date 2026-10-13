import Image from "next/image";
import { ImageControl,ImageColumn, ImageFrame,RoundButton,Polygon } from "@/ui/styles/Home/ImageHero";

function ImageHero(){
    return(
      
          <ImageColumn>
                <ImageFrame>
                    <Image
                    src="/Image2.png"
                    fill
                    objectFit="cover"
                    alt="image 3"
                    />
                </ImageFrame>
                <ImageControl>
                    <RoundButton>
                        <Polygon className="mt-0.5 ms-0.5 md:w-5.5 md:h-5.5" />
                    </RoundButton>
                </ImageControl>
            </ImageColumn>
    )
}
export default ImageHero