import Input,{  Textarea } from "@/ui/components/Input";
import { H2 } from "@/ui/components/Titltes";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";
import { Button } from "../../Buttons";

async function HostForm() {
  const {
    dictionary: {
      host: { title, name, type, email, description },
      common: { submit },
    },
  } = await getCurrentDictionary();

  return (
    <section className="host-form w-full flex flex-col border border-gray-400 p-3 ">
        <H2>{title}</H2>
        <form className="mt-4 flex flex-col gap-5">
          <div className="flex gap-5 xl:gap-2 flex-col xl:flex-row">
            <Input placeholder={name} />
            <Input placeholder={type} />
          </div>
          <Input placeholder={email} />
          <Textarea placeholder={description} aria-label={description} />
          <Button hasArrowIcon>{submit}</Button>
        </form>
    </section>
  );
}

export default HostForm;
