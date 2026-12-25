import { cn } from "@/ui/lib/utils";

type HeartIcon = {
    className?: string;
};
function HeartIcon({ className = "" }: HeartIcon) {
    return (
        <svg className={cn("h-7.5 w-7.5 lg:w-10 lg:h-10 fill-gray-700 stroke-white", className)} viewBox="0 0 41 42">
            <path strokeMiterlimit={10}
                d="M39.0502 18.8855C35.576 
            26.947 27.1776 35.0325 20.5161 40.5C13.1137 
            34.2503 5.4483 27.2423 1.62356 18.0553C-3.89839 4.69391 12.3009 
            -6.95942 20.5082 6.47385C29.1457 -7.36649 45.4407 5.39631 39.0502 18.8855Z" />
        </svg>

    )
}

export default HeartIcon;