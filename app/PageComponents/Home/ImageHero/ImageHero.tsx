import Image from "next/image";
import { ImageControl,ImageColumn, ImageFrame,RoundButton,Polygon } from "./";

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
                        <Polygon className="mt-0.5 ms-0.5 md:w-[1.375rem] md:h-[1.375rem]" />
                    </RoundButton>
                </ImageControl>
            </ImageColumn>
    )
}
export default ImageHero