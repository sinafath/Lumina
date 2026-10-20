import Link from "next/link";
import { MediumArrow } from "@/ui/components/Icons";
import { getCurrentDictionary, getCurrentLocale } from "@/ui/i18n/dictionaries";

type MoreLinkProps = {
    href: string;
};

async function MoreLink({ href }: MoreLinkProps) {
    const [{ dictionary }, locale] = await Promise.all([
        getCurrentDictionary(),
        getCurrentLocale(),
    ]);
    const localizedHref = href.startsWith("/") ? `/${locale}${href}` : href;

    return (
        <Link
            href={localizedHref}
            className="text-primary-200 flex gap-1 items-center lg:gap-2"
        >
            <span>{dictionary["experience.more"]}</span>
            <MediumArrow className="fill-primary-200" />
        </Link>
    );
}

export default MoreLink;
