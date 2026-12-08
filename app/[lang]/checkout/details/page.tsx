  import { Input, Textarea } from "@/ui/components/Input";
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
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";
import { Button } from "@/ui/components/Buttons";
import Image from "@/ui/components/Image/Image";

async function DetailPage() {
  const {
    dictionary: {
      common: {  submit },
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
                    alt=""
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
              <Button hasArrowIcon>{submit}</Button>
            </form>
          </DetailArticle>
        </DetailSectionContainer>
      </Section>
            <AsideDetails />

    </CheckoutExperience>
  );
}

export default DetailPage;
