import {
  ComboboxChips,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
} from "@/ui/components/Base/combobox";
import { cn } from "@/ui/lib/utils";
import { themeType } from "../Input/theme";
import ComboboxList from "./ComboboxList";
import ComboboxChipList from "./ComboboxChipList";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";
import { ComboboxFormProvider } from "./ComboboxFormContext";
import ComboboxClient from "./ComboboxClient";
import ComboboxChipsInput from "./ComboboxChipsInput";

type ComboboxMultipleProps = {
  placeholder: string;
  name: string;
  theme?: themeType;
  list: string[]
};
const themeStyles = {
  light: `border-gray-400 text-white placeholder:text-gray-200`,
  dark: `border-gray-800 text-black placeholder:text-gray-900`,
};

async function ComboboxMultiple({
  placeholder,
  name,
  theme = "light",
  list
}: ComboboxMultipleProps) {
  const {
    dictionary: {
      combobox: { noItemsFound },
    },
  } = await getCurrentDictionary();
  return (
    <ComboboxFormProvider name={name}>
      <ComboboxClient
        selectionMode="multiple"
        allowsEmptyCollection
      >
        <ComboboxChips
          className={cn(
            themeStyles[theme],
            "bg-transparent mx-0 border-b pb-2 lg:h-8.75 text-start"
          )}
        >
          <ComboboxChipList />
          <ComboboxChipsInput
            placeholder={placeholder}
            className="placeholder:text-gray-200"
          />
        </ComboboxChips>
        <ComboboxContent className="border border-gray-400">
          <ComboboxList list={<>  {list.map((item) => (
            <ComboboxItem key={item} id={item} value={{ name: item }}>
              {item}
            </ComboboxItem>
          ))}</>}>
            <ComboboxEmpty>{noItemsFound}</ComboboxEmpty>
          </ComboboxList>
        </ComboboxContent>
      </ComboboxClient>
    </ComboboxFormProvider>
  );
}

export default ComboboxMultiple;
