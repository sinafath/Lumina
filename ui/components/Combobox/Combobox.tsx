import {
  Combobox,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
} from "@/ui/shadcn/combobox";
import { cn } from "@/ui/lib/utils";
import { themeType } from "../Input/theme";
import ComboboxList from "./ComboboxList";
import ComboboxChipList from "./ComboboxChipList";
import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";

type ComboboxMultipleProps = {
  placeholder: string;
  theme?: themeType;
};

async function ComboboxMultiple({ placeholder, theme = "light" }: ComboboxMultipleProps) {
  const {
    dictionary: {
      combobox: { noItemsFound },
    },
  } = await getCurrentDictionary();

  const themeClassName =
    theme === "light"
      ? ` border-gray-400 text-white placeholder:text-gray-200 `
      : `border-gray-800 text-black placeholder:text-gray-900`;

  return (
    <Combobox
      selectionMode="multiple"
      allowsEmptyCollection
      className={"overflow-hidden flex-1 w-full"}
    >
      <ComboboxChips
        className={cn(
          themeClassName,
          `bg-transparent mx-0 border-b pb-2 lg:h-8.75 text-start`
        )}
      >
        <ComboboxChipList />
        <ComboboxChipsInput
          placeholder={placeholder}
          className={`placeholder:text-gray-200`}
        />
      </ComboboxChips>
      <ComboboxContent className="border border-gray-400">
        <ComboboxList>
          <ComboboxEmpty>{noItemsFound}</ComboboxEmpty>
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}

export default ComboboxMultiple;
