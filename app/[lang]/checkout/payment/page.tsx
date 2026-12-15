import { Suspense } from "react";
import {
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
import AsideDetails from "@/ui/sections/Checkout/AsideDetails";
import { getCurrentDictionary, getCurrentLocale, getDictionary, hasLocale } from "@/ui/lib/i18n/dictionaries";
import { getExperienceCardDataBySlug } from "@/database/repositories";
import { searchSchema } from "@/database/schema/searchSchema";
import searchParamsToValues from "@/database/lib/searchParamsToValues";
import { Button } from "@/ui/components/Buttons";
import Image from "@/ui/components/Image/Image";
import AsideDetailsSkeleton from "@/ui/features/Skeleton/Checkout/AsideDetailsSkeleton";
import DetailsContentSkeleton from "@/ui/features/Skeleton/Checkout/DetailsContentSkeleton";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }: PageProps<"/[lang]/checkout/payment">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { metadata: { pages: { checkoutPayment } } } = await getDictionary(lang);
  return checkoutPayment;
}

async function PaymentContent({
  searchParams,
}: Pick<PageProps<"/[lang]/checkout/payment">, "searchParams">) {
  const {
    experience: slug,
  } = searchParamsToValues(await searchParams, searchSchema);
  if (!slug) notFound();
  const locale = await getCurrentLocale();
  const experience = await getExperienceCardDataBySlug(slug, locale);
  if (!experience) notFound();
  const { image: { url, alt } } = experience;
  const {
    dictionary: {
      common: { submit },
      checkout: { paymentMethod },
    },
  } = await getCurrentDictionary();

  return (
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
          <H2>{paymentMethod}</H2>
          <Button hasArrowIcon>{submit}</Button>
        </DetailArticle>
      </DetailSectionContainer>
    </Section>
  );
}

function PaymentPage({
  searchParams,
}: PageProps<"/[lang]/checkout/payment">) {
  return (
    <CheckoutExperience>
      <Suspense fallback={<DetailsContentSkeleton />}>
        <PaymentContent searchParams={searchParams} />
      </Suspense>
      <Suspense fallback={<AsideDetailsSkeleton />}>
        <AsideDetails searchParams={searchParams} />
      </Suspense>
    </CheckoutExperience>
  );
}

export default PaymentPage;
