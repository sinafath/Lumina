import {
  CarouselContent,
} from "../../features/Comments/index";
import {
  Carousel,
  CarouselProviderServer,
} from "@/ui/components/Carousel";
import H3 from "@/ui/components/Titltes/H3";
import MoreLink from "@/ui/components/Links/MoreLink";
import { Cards } from "@/ui/styles/Experience/Comments";
import SectionHeader from "@/ui/features/SectionHeader/SectionHeader";
import Pagination from "@/ui/features/Pagination/Pagination";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";
import type { ReactNode } from "react";

async function Comments({ children }: { children: ReactNode }) {
  const {
    dictionary: {
      experience: { comments },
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

          <Carousel>
            <CarouselContent
              className="
                gap-0
                lg:grid-rows-none
                lg:grid-cols-2
              "
            >
              {children}
            </CarouselContent>
          </Carousel>
        </Cards>

        <Pagination />
      </CarouselProviderServer>
    </section>
  );
}

export default Comments;
