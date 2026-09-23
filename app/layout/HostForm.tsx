import { Input } from "@/components/Input";
import { H2 } from "../PageComponents/Home/Hero";
import ArrowButtonSmall from "@/components/Buttons/ArrowButtonSmall";



 function HostForm() {
    return (
        <section className="border border-[#AAA] p-3 w-full">
            <H2>Become a Host</H2>
            <form className="mt-4 flex flex-col gap-5">
                {["Name", "Type of Experience", "Email"].map((label) => (
                    <Input key={label} placeholder={label} />
                ))}
                <textarea placeholder="Description" aria-label="text-[#EBEBEA] Description" className="placeholder:text-[#EBEBEA] block  w-full resize-none bg-transparent outline-none  h-18 items-start border-b border-[#AAA] " />
                <ArrowButtonSmall>Submit</ArrowButtonSmall>
            </form>
        </section>
    );
}

export default HostForm

