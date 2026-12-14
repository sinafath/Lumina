import {
    ExperienceArticle,
    TrustFeature,
    Timeline,
    DetailSection,
    Comments,
    Comment,
    TimelineItem,
    FeatureItem,
} from "@/ui/sections/Experience";
import "@/ui/components/Layout/Footer/footer.css";
import { PiIcons } from "@/ui/components/Icons";
import { notFound } from "next/navigation";
import {
    listExperienceSlugs,
    getExperiencePageDataBySlug,
} from "@/database/repositories";
import { getCurrentLocale, getDictionary, hasLocale } from "@/ui/lib/i18n/dictionaries";
import type { Metadata } from "next";

function isPiIcon(icon: string | null): icon is keyof typeof PiIcons {
    return icon !== null && Object.prototype.hasOwnProperty.call(PiIcons, icon);
}

export async function generateStaticParams() {
    const slugs = await listExperienceSlugs();
    return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/experience/[slug]">): Promise<Metadata> {
    const { lang } = await params;
    if (!hasLocale(lang)) notFound();
    const { metadata: { pages: { experience } } } = await getDictionary(lang);
    return experience;
}

async function ExperiencePage({ params }: PageProps<"/[lang]/experience/[slug]">) {
    const { slug } = await params;
    const locale = await getCurrentLocale();
    const experience = await getExperiencePageDataBySlug(slug, locale);
    if (!experience) notFound();
    const {
        features,
        images,
        location:{ translations: [{ name }]  },
        reviews,
        timeline,
        translations: [{ description, title }],
    } = experience;
    return (
        <ExperienceArticle>
            <DetailSection
                title={title}
                locationDuration={name ?? ""}
                images={images}
                preview={description.slice(0, 200)}
                remainingDescription={description.slice(200)}
            />
            <TrustFeature>
                {features.map(({ feature: { translations: [{ description } = {}] = [], id, icon } }) =>
                    <FeatureItem key={id}
                        description={description ?? ""}
                        icon={isPiIcon(icon) ? icon : undefined} />
                )}
            </TrustFeature>
            <Comments reviewCount={reviews.length}>
                {reviews.map(({ id, createdAt, body, firstName, lastName }) => (
                    <Comment
                        key={id}
                        firstName={firstName}
                        lastName={lastName}
                        quote={body ?? ""}
                        date={createdAt.toLocaleDateString(locale, {
                            year: "numeric",
                            month: "long",
                        })}
                    />
                ))}
            </Comments>
            <Timeline timelineCount={timeline.length}>
                {timeline.map(({ translations:
                    [{ description, time }] = [], id }) =>
                    <TimelineItem
                        key={id}
                        time={time ?? ""}
                        description={description ?? ""}
                        timelineCount={timeline.length}
                    />
                )}
            </Timeline>
        </ExperienceArticle>
    );
}

export default ExperiencePage;
