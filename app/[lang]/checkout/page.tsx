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
} from "@/ui/sections/Checkout";
import { getCurrentLocale, getDictionary, hasLocale } from "@/ui/lib/i18n/dictionaries";
import { getExperienceCardDataBySlug } from "@/database/repositories";
import { getLocalTimeZone } from "@internationalized/date";
import { notFound } from "next/navigation";
import { searchSchema } from "@/database/schema/searchSchema";
import searchParamsToValues from "@/database/lib/searchParamsToValues";
import { buildFormUrl } from "@/ui/components/Form/buildFormUrl";
import formatCurrency from "@/ui/lib/localization/formatCurrency";
import Image from "@/ui/components/Image/Image";
import CheckoutReviewSkeleton from "@/ui/features/Skeleton/Checkout/CheckoutReviewSkeleton";
import type { Metadata } from "next";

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
    const {
        experience: slug,
        guests: { adults, children },
        dateRange: { start, end },
    } = searchParamsToValues(rawSearchParams, searchSchema);
    const locale = await getCurrentLocale();
    if (!slug) notFound();
    const experience = await getExperienceCardDataBySlug(slug, locale);
    if (!experience) notFound();
    const {
        translation: { title },
        image: { url, alt },
        city,
        price: { amountCents, currency } } = experience;
    const subtotal = formatCurrency(
        amountCents * (adults + children), currency, locale)
    return (
        <>
            <Section className="lg:gap-0">
                <DetailSectionContainer>
                    <GalleryContainer borderBottom={false}>
                        <CarouselFrame>
                            <CheckoutImageViewport>
                                <ImageFrame>
                                    <Image
                                        src={url}
                                        fill
                                        sizes="(min-width: 1280px) 66vw, 100vw"
                                        objectFit="cover"
                                        alt={alt ?? ""}
                                    />
                                </ImageFrame>
                            </CheckoutImageViewport>
                        </CarouselFrame>
                    </GalleryContainer>
                    <DetailArticle gap={3}>
                        {title && <H2>{title}</H2>}
                        <CheckoutSummaryTable
                            location={city.name}
                            pricePerPerson={formatCurrency(amountCents, currency, locale)}
                            subtotal={subtotal}
                            selectedDate={start && end
                                ? [start, end]
                                    .map((date) =>
                                        new Intl.DateTimeFormat(locale,
                                            { dateStyle: "medium" })
                                            .format(
                                                date.toDate(getLocalTimeZone()),
                                            ),
                                    )
                                    .join(" – ")
                                : undefined}
                            numberOfGuests={new Intl.NumberFormat(locale).format(adults + children)}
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
