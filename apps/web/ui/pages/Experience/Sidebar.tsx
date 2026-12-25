import Inputs from "@/web/ui/styles/shares/Inputs/Inputs"
import { DetailsRow, Rating } from "@/ui/components/Card";
import { getCurrentDictionary } from "@/shared/i18n/dictionaries";
import GuestInput from "@/web/ui/features/Inputs/GuestInput/GuestInput";
import DatePickerRange from "@/ui/components/Date/RangeDatePicker";
import { getExperienceCardDataBySlug } from "@/database/services";
import { notFound } from "next/navigation";
import ExperienceForm from "@/web/ui/features/Forms/ExperienceForm";
import Submit from "@/ui/components/Form/Submit";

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
    const experience = await getExperienceCardDataBySlug(locale, slug);
    if (!experience || !experience.title) notFound();
    const { price: formattedPrice, review, title: translationTitle } = experience;
    const numberFormatter = new Intl.NumberFormat(locale);
    const ratingFormatter = new Intl.NumberFormat(locale, {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
    });

    return (
        <ExperienceForm
            syncOnChange
            submitPathname="/checkout"
            defaultSubmitValues={{ experience: slug }}
            className={"xl:flex-col border-t gap-4 flex bg-transparent xl:gap-5 lg:flex-col"}>
            <div className="flex flex-col gap-1">
                <h2 className="text-2xl text-white truncate">{
                    translationTitle}</h2>
                <DetailsRow>
                    {review && (
                        <Rating>★
                            {`${ratingFormatter.format(
                                review.averageRating ?? 0)} (${numberFormatter.
                                    format(review.count)})`
                            }
                        </Rating>
                    )}
                    {formattedPrice && (
                        <p className="text-gray-400">{fromPrice} {formattedPrice}</p>
                    )}
                </DetailsRow>
            </div>
            <Inputs className="gap-5 pb-2">
                <DatePickerRange placeholder={when} />
                <GuestInput />
            </Inputs>
            <Submit
                hasArrowIcon
                className="self-end xl:self-start xl:w-full lg:self-start mt-0"
            >
                {book}
            </Submit>
        </ExperienceForm>
    );
}

export default SideBar;
