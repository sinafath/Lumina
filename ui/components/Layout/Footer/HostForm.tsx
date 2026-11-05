import { Input, Textarea } from "@/ui/components/Input";
import { H2 } from "@/ui/components/Titltes";
import ArrowButton from "../../Buttons";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";


async function HostForm() {
    const { dictionary } = await getCurrentDictionary();
    return (
        <section className="host-form w-full lg:flex-[1_1_0%] ">
            <div className="border border-gray-400 p-3 h-full ">
                <H2>{dictionary["host.title"]}</H2>
                <form className="mt-4 flex flex-col gap-5">
                    <div className="flex gap-5 xl:gap-2 flex-col xl:flex-row">
                        <Input placeholder={dictionary["host.name"]} />
                        <Input placeholder={dictionary["host.type"]} />
                    </div>
                    <Input placeholder={dictionary["host.email"]} />
                    <Textarea placeholder={dictionary["host.description"]} aria-label={dictionary["host.description"]} />
                    <ArrowButton>{dictionary["common.submit"]}</ArrowButton>
                </form>
            </div>
        </section>
    );
}

export default HostForm
