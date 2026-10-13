import { ArrowButton } from "@/ui/styles/Home/Hero";

function CheckoutContinueCard() {
  return (
    <div className="flex w-full flex-col items-start gap-3 bg-[#E8C670] p-4">
      <div className="flex w-33 items-center">
        <div className="flex w-16 shrink-0 items-center overflow-hidden">
          <p className="w-fit font-googleSans text-2xl text-[#333]">Total:</p>
        </div>
        <button className="flex w-fit cursor-pointer items-center justify-center overflow-hidden text-nowrap">
          <p className="w-fit font-googleSans text-base text-[#333]">€5,700</p>
        </button>
      </div>
      <div className="flex w-full flex-col items-start gap-2">
        <p className="w-full font-googleSans text-base text-[#1A1A1A]">
          Free cancellation up to 14 days before the experience
        </p>
        <div className="flex w-fit flex-col items-start justify-center gap-3">
          <ArrowButton theme="outline" fullWidth>
            Continue
          </ArrowButton>
        </div>
      </div>
    </div>
  );
}

export default CheckoutContinueCard;
