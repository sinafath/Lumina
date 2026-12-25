import {
  CarouselContent,
} from "@/web/ui/features/Comments/index";
import {
  Carousel,
  CarouselProviderServer,
} from "@/ui/components/Carousel";
import H3 from "@/ui/components/Titles/H3";
import MoreLink from "@/ui/components/Links/MoreLink";
import { Cards } from "@/web/ui/styles/Experience/Comments";
import SectionHeader from "@/web/ui/styles/shares/SectionHeader/SectionHeader";
import Pagination from "@/web/ui/features/Pagination/Pagination";
import { getCurrentDictionary } from "@/shared/i18n/dictionaries";
import type { ReactNode } from "react";

async function Comments({
  children,
  reviewCount,
}: {
  children: ReactNode;
  reviewCount: number;
}) {
  const {
    dictionary: {
      experience: { comments, noReviews },
    },
  } = await getCurrentDictionary();

  return (
    <section>
      <CarouselProviderServer>
        <Cards>
          <SectionHeader>
            <H3>{comments}</H3>
            <MoreLink href="/experience/private-sunset-yacht" />
          </SectionHeader>

          {reviewCount === 0 ? (
            <p className="py-8 text-center border-e border-t border-gray-400 text-gray-400">{noReviews}</p>
          ) : (
            <Carousel>
              <CarouselContent
                className={`
                  gap-0
                  lg:grid-rows-none
                  ${reviewCount === 1 ? "lg:grid-cols-1" : "lg:grid-cols-2"}
                `}
              >
                {children}
              </CarouselContent>
            </Carousel>
          )}
        </Cards>

        {reviewCount > 1 && <Pagination />}
      </CarouselProviderServer>
    </section>
  );
}

export default Comments;
