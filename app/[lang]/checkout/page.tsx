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
    Image,
    CheckoutExperience,
    CheckoutImageViewport,
    Section,
} from "@/ui/sections/Checkout";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";
import { getExperienceCardDataBySlug } from "@/database/repositories";
import { getLocalTimeZone } from "@internationalized/date";
import { notFound } from "next/navigation";
import { searchSchema } from "@/ui/features/Forms/schema/searchSchema";
import searchParamsToValues from "@/ui/components/Form/parse";
import formatCurrency from "@/ui/lib/localization/formatCurrency";

async function SearchPage({
    searchParams,
}: PageProps<"/[lang]/checkout">) {
    const {
        experience: slug,
        guests: { adults = 0, children = 0 } = {},
        dateRange: { start, end } = {},
    } = searchParamsToValues(await searchParams, searchSchema);
    const { locale, dictionary: { common: { image3 }, experience: { title } } }
        = await getCurrentDictionary();
    const experience = slug
        ? await getExperienceCardDataBySlug(slug, locale)
        : null;
    if (slug && !experience) notFound();
    const {
        translation,
        image,
        city,
        price: { amountCents, currency } = {},
    } = experience ?? {};
    const selectedDate = start && end
        ? [start, end]
            .map((date) =>
                new Intl.DateTimeFormat(locale, { dateStyle: "medium" })
                    .format(
                        date.toDate(getLocalTimeZone()),
                    ),
            )
            .join(" – ")
        : undefined;
    const [pricePerPerson, subtotal] =
        amountCents !== undefined && currency
            ? [formatCurrency(amountCents, currency, locale),
            formatCurrency(amountCents *
                (adults + children), currency, locale)]
            : [undefined, undefined];

    return (
        <CheckoutExperience>
            <CheckoutSidebar />
            <Section className="lg:gap-0">
                <DetailSectionContainer>
                    <GalleryContainer borderBottom={false}>
                        <CarouselFrame>
                            <CheckoutImageViewport>
                                <ImageFrame>
                                    <Image
                                        src="/Image2.png"
                                        fill
                                        objectFit="cover"
                                        alt={image?.alt ?? image3}
                                    />
                                </ImageFrame>
                            </CheckoutImageViewport>
                        </CarouselFrame>
                    </GalleryContainer>
                    <DetailArticle gap={3}>
                        <H2>{translation?.title ?? title}</H2>
                        <CheckoutSummaryTable
                            location={city?.name}
                            selectedDate={selectedDate}
                            numberOfGuests={new Intl.NumberFormat(locale).format(adults + children)}
                            pricePerPerson={pricePerPerson}
                            subtotal={subtotal}
                        />
                    </DetailArticle>
                </DetailSectionContainer>
                <CheckoutContinueCard />
            </Section>
        </CheckoutExperience>
    );
}

export default SearchPage;
