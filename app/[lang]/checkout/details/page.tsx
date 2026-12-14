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
import { getCurrentDictionary, getDictionary, hasLocale } from "@/ui/lib/i18n/dictionaries";
import { getExperienceCardDataBySlug, getUserWithProfileById } from "@/database/repositories";
import { verifySession, verifyCheckoutSession } from "@/database/lib/session";
import { notFound } from "next/navigation";
import { searchSchema } from "@/ui/features/Forms/schema/searchSchema";
import searchParamsToValues from "@/ui/components/Form/parse";
import { buildFormUrl } from "@/ui/components/Form/buildFormUrl";
import { Button } from "@/ui/components/Buttons";
import Input from "@/ui/components/Input/Input";
import { Textarea } from "@/ui/components/Input";
import CheckoutDetailsForm from "@/ui/features/Forms/FormComponents/CheckoutDetailsForm";
import Image from "@/ui/components/Image/Image";
import AsideDetailsSkeleton from "@/ui/features/Skeleton/Checkout/AsideDetailsSkeleton";
import DetailsContentSkeleton from "@/ui/features/Skeleton/Checkout/DetailsContentSkeleton";
import type { Metadata } from "next";

export async function generateMetadata({ params }: PageProps<"/[lang]/checkout/details">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { metadata: { pages: { checkoutDetails } } } = await getDictionary(lang);
  return checkoutDetails;
}

async function DetailsContent({
  searchParams,
}: Pick<PageProps<"/[lang]/checkout/details">, "searchParams">) {
  const { experience: slug } = searchParamsToValues(
    await searchParams,
    searchSchema,
  );
  if (!slug) notFound();
  const searchUrl = buildFormUrl("/checkout/payment", await searchParams).url;

  const {
    locale,
    dictionary: {
      common: { submit },
      checkout: {
        guestInformation,
        firstName: firstNameLabel,
        lastName: lastNameLabel,
        phoneNumber: phoneNumberLabel,
        specialRequests: specialRequestsLabel,
        requiredField,
      },
    },
  } = await getCurrentDictionary();
  const experience = await getExperienceCardDataBySlug(slug, locale);
  if (!experience) notFound();
  const { image:{ url, alt } } = experience;
  const session = await verifySession();
  const {userId} = session;
  const { phoneNumber, specialRequests } = await verifyCheckoutSession();
  const user = session ? await getUserWithProfileById(Number(userId)) : null;
  const [firstName, ...lastNameParts] = user?.profile?.name?.split(" ");
  const initialValues = session
    ? {
        firstName,
        lastName: lastNameParts.join(" "),
        phoneNumber,
        specialRequests: specialRequests ,
      }
    : undefined;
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
          <H2>{guestInformation}</H2>
          <CheckoutDetailsForm
            requiredField={requiredField}
            searchUrl={searchUrl}
            initialValues={initialValues}
          >
            <Input
              name="firstName"
              placeholder={firstNameLabel}
              aria-label={firstNameLabel}
              disabled={!!session && firstName !== ""}
              required
            />
            <Input
              name="lastName"
              placeholder={lastNameLabel}
              aria-label={lastNameLabel}
              disabled={!!session && lastName !== ""}
              required
            />
            <Input
              name="phoneNumber"
              type="tel"
              placeholder={phoneNumberLabel}
              aria-label={phoneNumberLabel}
              disabled={!!session && phoneNumber !== ""}
              required
            />
            <Textarea
              name="specialRequests"
              placeholder={specialRequestsLabel}
              aria-label={specialRequestsLabel}
              required
            />
            <Button type="submit" hasArrowIcon>
              {submit}
            </Button>
          </CheckoutDetailsForm>
        </DetailArticle>
      </DetailSectionContainer>
    </Section>
  );
}

function DetailPage({
  searchParams,
}: PageProps<"/[lang]/checkout/details">) {
  return (
    <CheckoutExperience>
      <Suspense fallback={<DetailsContentSkeleton />}>
        <DetailsContent searchParams={searchParams} />
      </Suspense>
      <Suspense fallback={<AsideDetailsSkeleton />}>
        <AsideDetails searchParams={searchParams} />
      </Suspense>
    </CheckoutExperience>
  );
}

export default DetailPage;
