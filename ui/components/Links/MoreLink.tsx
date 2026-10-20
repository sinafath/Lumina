import Link from "next/link";
import { MediumArrow } from "@/ui/components/Icons";

type MoreLinkProps = {
    href: string;
};

function MoreLink({ href }: MoreLinkProps) {
    return (
        <Link
            href={href}
            className="text-primary-200 flex gap-1 items-center lg:gap-2"
        >
            <span>more</span>
            <MediumArrow className="fill-primary-200" />
        </Link>
    );
}

export default MoreLink;
