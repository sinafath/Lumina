import { AuthPage, ImageViewport, ImagePanel } from "@/ui/styles/Auth/login";
import Image from "next/image";
import { Footer, HostForm, Links } from "@/ui/components/Layout";

export default function Layout({ children }: LayoutProps<"/[lang]">) {
    return (
        <><AuthPage>
            <ImagePanel>
                <ImageViewport>
                    <Image
                        fill
                        sizes="100vw"
                        objectFit="cover"
                        src="/bart-ros-4rrexf-JVWY-unsplash.jpg"
                        className="h-full w-full shrink-0"
                        alt="Login background"
                    />
                </ImageViewport>
            </ImagePanel>
            {children}
        </AuthPage>
        </>

    );
}
