import imageLoader from "@/ui/lib/image-loder";
import NextImage from "next/image";
import { ComponentProps } from "react";

function Image(props:ComponentProps<typeof NextImage>){
    return        <NextImage
                    loader={imageLoader}
                    {...props}
                  />
}
export default Image