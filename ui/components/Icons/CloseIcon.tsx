import { cn } from "@/ui/lib/utils";

type CloseIconProps = {
    className?: string;
};

function CloseIcon({ className }: CloseIconProps) {
  
    return (
        <svg className={cn("h-4.75 w-4.75 fill-none stroke-2 stroke-primary-200", className)} viewBox="0 0 19 19" xmlns="http://www.w3.org/2000/svg">
            <line  x1="0.876014" y1="0.495201" x2="17.876" y2="17.4952" />
            <path  d="M17.5225 0.348391L0.522461 17.8488" />
        </svg>
    );
}

export default CloseIcon;