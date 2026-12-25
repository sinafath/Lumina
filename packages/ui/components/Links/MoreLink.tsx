import Link from "next/link";
import { MediumArrow } from "@/ui/components/Icons";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";

type MoreLinkProps =
    | { href: string; link?: true }
    | { href?: never; link?: false };

async function MoreLink(props: MoreLinkProps) {
    const {
        dictionary: { experience: { more } },
        locale,
    } = await getCurrentDictionary();

    const className = "text-primary-200 flex gap-1 items-center lg:gap-2";
    const content = (
        <>
            <span>{more}</span>
            <MediumArrow className="fill-primary-200" />
        </>
    );

    if (props.link === true && props.href === undefined) {
        throw new Error("MoreLink requires href when link is true");
    }

    if (props.link === false || props.href === undefined) {
        return <span className={className}>{content}</span>;
    }

    const localizedHref = props.href.startsWith("/")
        ? `/${locale}${props.href}`
        : props.href;

    return <Link href={localizedHref} className={className}>{content}</Link>;
}

export default MoreLink;
