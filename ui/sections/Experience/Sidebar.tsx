import Inputs from "@/ui/styles/shares/Inputs/Inputs"
import { DetailsRow, Rating } from "@/ui/components/Card";
import { Button } from "@/ui/components/Buttons";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";
import SearchFiltersForm from "@/ui/features/Forms/FormComponents/SearchFiltersForm";
import GuestInput from "@/ui/features/Inputs/GuestInput/GuestInput";
import DatePickerRange from "@/ui/components/Date/RangeDatePicker";
import { getExperienceCardDataBySlug } from "@/database/repositories";
import { notFound } from "next/navigation";
import formatCurrency from "@/ui/lib/localization/formatCurrency";

async function SideBar({ slug }: { slug: string }) {
    const {
        locale,
        dictionary: {
            common: { when },
            experience: {
                fromPrice,
                book,
            },
        },
    } = await getCurrentDictionary();
    const experience = await getExperienceCardDataBySlug(slug, locale);
    if (!experience || !experience.translation || !experience.translation.title) notFound();
    const { price: { amountCents, currency }, review, translation } = experience;
    const numberFormatter = new Intl.NumberFormat(locale);
    const ratingFormatter = new Intl.NumberFormat(locale, {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
    });

    const formattedPrice = (amountCents && currency)
        ? formatCurrency(
            amountCents,
            currency,
            locale,
        )
        : null;

    return (
        <SearchFiltersForm
            syncOnChange
            submitPathname="/checkout"
            defaultSubmitValues={{ experience: slug }}
            className={"xl:flex-col border-t gap-4 flex bg-transparent xl:gap-5 lg:flex-col"}>
            <div className="flex flex-col gap-1">
                <h2 className="text-2xl text-white truncate">{
                    translation.title}</h2>
                <DetailsRow>
                    {review && (
                        <Rating>★
                            {`${ratingFormatter.format(
                                review.averageRating)} (${numberFormatter.
                                    format(review.count)})`
                            }
                        </Rating>
                    )}
                    {formattedPrice && (
                        <p className="text-gray-400">{fromPrice} {formattedPrice}</p>
                    )}
                </DetailsRow>
            </div>
            <Inputs className="gap-4">
                <DatePickerRange placeholder={when} />
                <GuestInput />
            </Inputs>
            <Button
                hasArrowIcon
                className="self-end xl:self-start xl:w-full lg:self-start mt-0"
            >
                {book}
            </Button>
        </SearchFiltersForm>
    );
}

export default SideBar;
