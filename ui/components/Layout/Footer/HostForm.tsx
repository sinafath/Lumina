import { H2 } from "@/ui/components/Titles";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";
import HostFormComponent from "@/ui/features/Forms/HostForm";
import Input, { Textarea } from "../../Input";
import { cn } from "cn";

async function  HostForm({className}:{className?:string}) {
  const {
    dictionary: {

      host: { title, name,
        type,
        email,
        description },
    },
  } = await getCurrentDictionary();

  return (
    <section className={cn("w-full flex flex-col border border-gray-400 p-3 ",className)}>
      <H2>{title}</H2>
      <HostFormComponent>
        <div className="flex gap-5 xl:gap-2 flex-col xl:flex-row">
          <Input name="name" placeholder={name} aria-label={name} required />
          <Input name="type" placeholder={type} aria-label={type} required />
        </div>
        <Input
          name="email"
          type="email"
          placeholder={email}
          aria-label={email}
          required
        />
        <Textarea
          name="description"
          placeholder={description}
          aria-label={description}
          required
        />
      </HostFormComponent>
    </section>
  );
}

export default HostForm;
