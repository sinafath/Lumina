import { hasChildren } from "@/ui/lib/type";

type RoundButtonProps = hasChildren & {
  onClick?: () => void;
  className?: string;
  ariaLabel?: string;
};
function RoundButton({ children, onClick, className = "", ariaLabel }: RoundButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className={`rounded-full border border-[#D9D9D9]
    flex items-center justify-center w-full h-full cursor-pointer ${className}`}
    >
      {children}
    </button>
  );
}
export default RoundButton;