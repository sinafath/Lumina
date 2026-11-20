import {
  ComboboxChip,
  ComboboxChipList,
  ComboboxChips,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxList,
  ComboboxItem,
} from "@/ui/components/Base/combobox";
import { cn } from "@/ui/lib/utils";
import { themeType } from "../Input/theme";
import { ComboboxFormProvider } from "./ComboboxFormContext";
import ComboboxClient from "./ComboboxClient";
import ComboboxChipsInput from "./ComboboxChipsInput";

type ComboboxMultipleProps = {
  placeholder: string;
  name: string;
  color?: themeType;
  list: string[]
  noItemsFoundText: string
};
const themeStyles = {
  white: `border-gray-400 text-white placeholder:text-gray-200`,
  black: `border-gray-800 text-black placeholder:text-gray-900`,
};

async function ComboboxMultiple({
  placeholder,
  name,
  color = "white",
  list,
  noItemsFoundText
}: ComboboxMultipleProps) {
  return (
    <ComboboxFormProvider name={name}>
      <ComboboxClient
        selectionMode="multiple"
        allowsEmptyCollection
      >
        <ComboboxChips
          className={cn(
            themeStyles[color],
            "bg-transparent mx-0 border-b pb-2 lg:h-8.75 text-start"
          )}
        >
          <ComboboxChipList<{ name: string }>>
            {(value) => <ComboboxChip id={value.name}>{value.name}</ComboboxChip>}
          </ComboboxChipList>
          <ComboboxChipsInput
            placeholder={placeholder}
            className="placeholder:text-gray-200"
          />
        </ComboboxChips>
        <ComboboxContent className="border border-gray-400">
          <ComboboxList
            renderEmptyState={() => <ComboboxEmpty>{noItemsFoundText}</ComboboxEmpty>}
          >{
              () => <>  {list.map((item) => (
                <ComboboxItem key={item} id={item} value={{ name: item }}>
                  {item}
                </ComboboxItem>
              ))}</>}
          </ComboboxList>
        </ComboboxContent>
      </ComboboxClient>
    </ComboboxFormProvider>
  );
}

export default ComboboxMultiple;
