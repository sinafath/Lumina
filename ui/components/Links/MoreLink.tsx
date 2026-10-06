import Link from "next/link";
import { MediumArrow } from "@/ui/components/Icons";

type MoreLinkProps = {
    href: string;
};

function MoreLink({ href }: MoreLinkProps) {
    return (
        <Link
            href={href}
            className="text-[#E8C670] flex gap-1 items-center lg:gap-2"
        >
            <span>more</span>
            <MediumArrow className="fill-[#E8C670]" />
        </Link>
    );
}

export default MoreLink;
