import { Suspense } from "react";
import {
    CheckoutSidebar,
    CheckoutSummaryTable,
    CheckoutContinueCard,
    CarouselFrame,
    DetailArticle,
    DetailSectionContainer,
    GalleryContainer,
    ImageFrame,
    H2,
    CheckoutExperience,
    CheckoutImageViewport,
    Section,
} from "@/web/ui/pages/Checkout";
import { getDictionary, hasLocale } from "@/shared/i18n/dictionaries";
import { getLocalTimeZone } from "@internationalized/date";
import { notFound } from "next/navigation";
import { buildFormUrl } from "@/ui/components/Form/buildFormUrl";
import Image from "@/ui/components/Image/Image";
import CheckoutReviewSkeleton from "@/web/ui/features/Skeleton/Checkout/CheckoutReviewSkeleton";
import type { Metadata } from "next";
import getCheckoutSummaryFromSearchParams from "@/web/lib/adapters/getCheckoutSummaryFromSearchParams";

export async function generateMetadata({ params }: PageProps<"/[lang]/checkout">): Promise<Metadata> {
    const { lang } = await params;
    if (!hasLocale(lang)) notFound();
    const { metadata: { pages: { checkout } } } = await getDictionary(lang);
    return checkout;
}

async function CheckoutPageContent({
    searchParams,
}: Pick<PageProps<"/[lang]/checkout">, "searchParams">) {
    const rawSearchParams = await searchParams;
    const summary = await getCheckoutSummaryFromSearchParams(rawSearchParams);
    if (!summary) notFound();
    const {
        city,
        coverImage,
        title,
        dateRange: { start, end },
        subtotal,
        pricePerPerson,
        language,
        numberOfGuests,
    } = summary;

    return (
        <>
            <Section className="lg:gap-0">
                <DetailSectionContainer>
                    <GalleryContainer borderBottom={false}>
                        <CarouselFrame>
                            <CheckoutImageViewport>
                                <ImageFrame>
                                    <Image
                                        src={coverImage?.url}
                                        fill
                                        sizes="(min-width: 1280px) 66vw, 100vw"
                                        objectFit="cover"
                                        alt={coverImage?.alt ?? ""}
                                    />
                                </ImageFrame>
                            </CheckoutImageViewport>
                        </CarouselFrame>
                    </GalleryContainer>
                    <DetailArticle gap={3}>
                        {title && <H2>{title}</H2>}
                        <CheckoutSummaryTable
                            location={city.name}
                            pricePerPerson={pricePerPerson}
                            subtotal={subtotal}
                            selectedDate={start && end
                                ? [start, end]
                                    .map((date) =>
                                        new Intl.DateTimeFormat(language,
                                            { dateStyle: "medium" })
                                            .format(
                                                date.toDate(getLocalTimeZone()),
                                            ),
                                    )
                                    .join(" – ")
                                : undefined}
                            numberOfGuests={numberOfGuests}
                        />
                    </DetailArticle>
                </DetailSectionContainer>
                <CheckoutContinueCard subtotal={subtotal}
                    detailsHref={buildFormUrl("/checkout/details",
                        rawSearchParams).url}
                />
            </Section>
            <CheckoutSidebar
                subtotal={subtotal}
                detailsHref={buildFormUrl("/checkout/details",
                    rawSearchParams).url}
            />
        </>
    );
}

function CheckoutPage({
    searchParams,
}: PageProps<"/[lang]/checkout">) {
    return (
        <CheckoutExperience>
            <Suspense fallback={<CheckoutReviewSkeleton />}>
                <CheckoutPageContent searchParams={searchParams} />
            </Suspense>
        </CheckoutExperience>
    );
}

export default CheckoutPage;
