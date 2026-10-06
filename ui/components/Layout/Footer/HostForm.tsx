import { Input } from "@/ui/components/Input";;
import ArrowButtonSmall from "@/ui/components/Buttons/ArrowButtonSmall";
import { H2 } from "@/ui/components/Titltes";



function HostForm() {
    return (
        <section className="w-full lg:flex-[1_1_0%] ">
           <div className="border border-[#AAA] p-3 h-full ">
            <H2>Become a Host</H2>
            <form className="mt-4 flex flex-col gap-5">
                <div className="flex gap-5 xl:gap-2 flex-col xl:flex-row">
                    <Input key={"Name"} placeholder={"Name"} />
                    <Input key={"Type of Experience"} placeholder={"Type of Experience"} />
                </div>
                <Input key={"Email"} placeholder={"Email"} />
                <textarea placeholder="Description" aria-label=" Description" className="text-white text-lg placeholder:text-[#EBEBEA] block  w-full resize-none bg-transparent outline-none  h-18 items-start border-b border-[#AAA] " />
                <ArrowButtonSmall>Submit</ArrowButtonSmall>
            </form>
            </div>
        </section>
    );
}

export default HostForm

