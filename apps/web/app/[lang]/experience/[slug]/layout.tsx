import { Suspense } from "react";
import {
    ExperienceSection,
    Aside,
    Sidebar,
    ExperienceMoreSection,
} from "@/web/ui/pages/Experience";
import ExperienceSidebarSkeleton from "@/web/ui/features/Skeleton/ExperienceSidebarSkeleton";
import "@/components/Layout/Footer/footer.css";
import { Footer, Links } from "@/web/ui/Layout";
import HostForm from "@/web/ui/Layout/Footer/HostForm";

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
