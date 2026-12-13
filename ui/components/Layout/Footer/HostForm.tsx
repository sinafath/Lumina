import { H2 } from "@/ui/components/Titltes";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";
import HostFormFields from "@/ui/features/Forms/FormComponents/HostForm";

async function HostForm() {
  const {
    dictionary: {
      host: { title },
    },
  } = await getCurrentDictionary();

  return (
    <section className="host-form w-full flex flex-col border border-gray-400 p-3 ">
        <H2>{title}</H2>
        <HostFormFields>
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
          </HostFormFields>
    </section>
  );
}

export default HostForm;
