import {
    ExperienceSection, ExperienceArticle, Aside,
    TrustFeature, Timeline, DetailSection,
    Comments, ExperienceMoreSection, Sidebar,
    Comment, TimelineItem, FeatureItem,
} from "@/ui/pages/Experience";
import "@/ui/components/Layout/Footer/footer.css";
import { notFound } from "next/navigation";
import {
    listExperienceSlugs,
    getExperiencePageDataBySlug,
} from "@/database/repositories";
import { getCurrentLocale } from "@/ui/lib/i18n/dictionaries";

export async function generateStaticParams() {
    const slugs = await listExperienceSlugs();
    return slugs.map((slug) => ({ slug }));
}

async function ExperiencePage({ params }: PageProps<"/[lang]/experience/[slug]">) {
    const { slug } = await params;
    const locale = await getCurrentLocale();
    const experience = await getExperiencePageDataBySlug(slug, locale);
    if (!experience) notFound();
    const {
        features,
        prices: [{ amountCents }],
        images,
        location
        , reviews,
        timeline,
        translations: [{ description, title }]
        ,id
    } = experience
    const { translations: [{ name }] = [] } = location ?? {}
    return (
        <main className="w-full">
            <ExperienceSection>
                <Aside className="md:mt-0 md:block">
                    <Sidebar />
                </Aside>
                <ExperienceArticle>
                    <DetailSection
                        title={title}
                        locationDuration={name ?? ""}
                        images={images}
                        preview={description.slice(0, 200)}
                        remainingDescription={description.slice(200)}
                    />
                    <TrustFeature>
                        {features.map(({ feature: { translations: [{ description }] = [], id } }) =>
                            <FeatureItem key={id}
                                description={description} />
                        )}
                    </TrustFeature>
                    <Comments>
                        {reviews.map(({ id, createdAt, body, user }) => (
                            <Comment
                                key={id}
                                name={user?.profile?.name ?? "Guest"}
                                quote={body ?? ""}
                                date={createdAt.toLocaleDateString(locale, {
                                    year: "numeric",
                                    month: "long",
                                })}
                            />
                        ))}
                    </Comments>
                    <Timeline>
                        {timeline.map(({ translations:
                            [{ description, time }] = [], id }) =>
                            <TimelineItem
                                key={id}
                                time={time ?? ""}
                                description={description ?? ""}
                            />
                        )}
                    </Timeline>
                </ExperienceArticle>
            </ExperienceSection>
            <ExperienceMoreSection id={id} />
        </main>
    );
}

export default ExperiencePage
