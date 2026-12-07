import { Suspense } from "react";
import {
    ExperienceSection,
    Aside,
    Sidebar,
    ExperienceMoreSection,
} from "@/ui/sections/Experience";
import ExperienceSidebarSkeleton from "@/ui/features/Skeleton/ExperienceSidebarSkeleton";
import "@/ui/components/Layout/Footer/footer.css";

async function ExperienceLayout({
    children,
    params,
}: LayoutProps<"/[lang]/experience/[slug]">) {
    const { slug } = await params;

    return (
        <main className="w-full">
            <ExperienceSection>
                <Aside className="md:mt-0 md:block">
                    <Suspense fallback={<ExperienceSidebarSkeleton />}>
                        <Sidebar slug={slug} />
                    </Suspense>
                </Aside>
                {children}
            </ExperienceSection>
            <ExperienceMoreSection slug={slug} />
        </main>
    );
}

export default ExperienceLayout;
