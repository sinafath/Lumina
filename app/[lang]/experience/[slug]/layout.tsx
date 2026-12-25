import { Suspense } from "react";
import {
    ExperienceSection,
    Aside,
    Sidebar,
    ExperienceMoreSection,
} from "@/ui/sections/Experience";
import ExperienceSidebarSkeleton from "@/ui/features/Skeleton/ExperienceSidebarSkeleton";
import "@/ui/components/Layout/Footer/footer.css";
import { Footer, HostForm, Links } from "@/ui/components/Layout";

async function ExperienceLayout({
    children,
    params,
}: LayoutProps<"/[lang]/experience/[slug]">) {
    const { slug } = await params;
    return (
        <>
            <main className="w-full">
                <ExperienceSection>
                    <Aside className="md:mt-0 md:block">
                        <Suspense fallback={<ExperienceSidebarSkeleton />}>
                            <Sidebar slug={slug} />
                        </Suspense>
                    </Aside>
                    {children}
                </ExperienceSection>
                <Suspense fallback={null}>
                    <ExperienceMoreSection slug={slug} />
                </Suspense>
            </main>
            <Footer className="xl:mt-0 mt-4">
                <HostForm className="invisible hidden xl:flex" />
                <Links />
            </Footer>
        </>
    );
}

export default ExperienceLayout;
