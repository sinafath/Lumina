  import { Input, Textarea } from "@/ui/components/Input";
import {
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
} from "@/ui/pages/Checkout";
import AsideDetails from "@/ui/pages/Checkout/AsideDetails";
import { ArrowButton } from "@/ui/styles/Home/Hero";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";

async function DetailPage() {
  const {
    dictionary: {
      common: { image3, submit },
      checkout: {
        guestInformation,
        firstName,
        lastName,
        phoneNumber,
        specialRequests,
      },
    },
  } = await getCurrentDictionary();

  return (
    <CheckoutExperience>
      <AsideDetails />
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
                    alt={image3}
                  />
                </ImageFrame>
              </CheckoutImageViewport>
            </CarouselFrame>
          </GalleryContainer>
          <DetailArticle gap={3}>
            <H2>{guestInformation}</H2>
            <form className="flex flex-col gap-5">
              {[firstName, lastName, phoneNumber].map((label) => (
                <Input key={label} placeholder={label} />
              ))}
              <Textarea placeholder={specialRequests} />
              <ArrowButton>{submit}</ArrowButton>
            </form>
          </DetailArticle>
        </DetailSectionContainer>
      </Section>
    </CheckoutExperience>
  );
}

export default DetailPage;
