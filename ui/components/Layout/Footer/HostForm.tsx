import { Input, Textarea } from "@/ui/components/Input";
import { H2 } from "@/ui/components/Titltes";
import ArrowButton from "../../Buttons";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";

async function HostForm() {
  const {
    dictionary: {
      host: { title, name, type, email, description },
      common: { submit },
    },
  } = await getCurrentDictionary();

  return (
    <section className="host-form w-full lg:flex-[1_1_0%]">
      <div className="border border-gray-400 p-3 w-full h-full">
        <H2>{title}</H2>
        <form className="mt-4 flex flex-col gap-5">
          <div className="flex gap-5 xl:gap-2 flex-col xl:flex-row">
            <Input placeholder={name} />
            <Input placeholder={type} />
          </div>
          <Input placeholder={email} />
          <Textarea placeholder={description} aria-label={description} />
          <ArrowButton>{submit}</ArrowButton>
        </form>
      </div>
    </section>
  );
}

export default HostForm;
