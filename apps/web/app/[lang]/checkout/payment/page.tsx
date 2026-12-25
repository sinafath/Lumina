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
} from "@/web/ui/pages/Checkout";
import AsideDetails from "@/web/ui/pages/Checkout/AsideDetails";
import { getCurrentDictionary, getDictionary, hasLocale } from "@/shared/i18n/dictionaries";
import { Button } from "@/ui/components/Buttons";
import Image from "@/ui/components/Image/Image";
import AsideDetailsSkeleton from "@/web/ui/features/Skeleton/Checkout/AsideDetailsSkeleton";
import DetailsContentSkeleton from "@/web/ui/features/Skeleton/Checkout/DetailsContentSkeleton";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import getCheckoutSummaryFromSearchParams from "@/web/lib/adapters/getCheckoutSummaryFromSearchParams";

export async function generateMetadata({ params }: PageProps<"/[lang]/checkout/payment">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { metadata: { pages: { checkoutPayment } } } = await getDictionary(lang);
  return checkoutPayment;
}

async function PaymentContent({
  searchParams,
}: Pick<PageProps<"/[lang]/checkout/payment">, "searchParams">) {
  const summary = await getCheckoutSummaryFromSearchParams(await searchParams);
  if (!summary) notFound();
  const { coverImage} = summary;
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
