import { AuthPage, ImageViewport, ImagePanel } from "@/web/ui/styles/Auth/login";
import Image from "next/image";
import { Footer, Links } from "@/components/Layout";
import HostForm from "@/components/Layout/Footer/HostForm";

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
