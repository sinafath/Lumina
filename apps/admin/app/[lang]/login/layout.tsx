import { AuthPage, ImageViewport, ImagePanel } from "@/admin/ui/styles/Auth/login";
import Image from "next/image";

export default function Layout({ children }: LayoutProps<"/[lang]">) {
    return (
        <>
            <AuthPage>
                <ImagePanel>
                    <ImageViewport>
                        <Image
                            fill
                            sizes="100vw"
                            objectFit="cover"
                            src="/garrhet-sampson-bd6OIhXW0ns-unsplash.jpg"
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
