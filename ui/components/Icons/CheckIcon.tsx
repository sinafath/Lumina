import { cn } from "@/ui/lib/utils";

type CheckIconProps = {
    className?: string;
};

function CheckIcon({ className = "" }: CheckIconProps) {
    return (
        <svg className={cn("h-7.5 w-7.5 lg:w-10 lg:h-10 fill-gray-700 stroke-white", className)} viewBox="0 0 31 31">
            <path
                strokeMiterlimit={10}
                d="M1.15103 20.042L10.3506 29.5696C11.3768 30.6316 13.1831 30.9675 
                14.0893 29.5936L30.0581 5.30067C30.5081 4.6167 30.7542 3.61475 
                30.1001 3.01477C29.1699 2.16281 28.1437 1.47884 27.0875 0.758875C26.5715 
                0.41089 25.5573 0.362888 25.1732 0.932863L21.2905 6.69861L11.6649 
                21.41L5.36976 14.9842C4.82967 14.4323 3.97752 14.5823 3.43143 
                15.0143L1.001 17.5161C0.676946 17.8521 0.472911 18.3381 
                0.502916 18.8061C0.52692 19.2081 0.772963 19.64 1.15703 20.036L1.15103 20.042Z"
            />
        </svg>
    );
}
export {CheckIconProps}

export default CheckIcon;