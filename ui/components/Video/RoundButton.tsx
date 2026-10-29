import { hasChildren } from "@/ui/lib/type";

type RoundButtonProps = hasChildren & {
  onClick?: () => void;
  className?: string;
};
function RoundButton({ children, onClick, className = ""}: RoundButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border border-[#D9D9D9]
    flex items-center justify-center w-full h-full cursor-pointer ${className}`}
    >
      {children}
    </button>
  );
}
export default RoundButton