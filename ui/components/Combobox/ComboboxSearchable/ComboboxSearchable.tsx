import {
  ComboboxChips,
  ComboboxContent,
} from "@/ui/components/Base/combobox";
import { cn } from "@/ui/lib/utils";
import { themeType } from "../../Input/theme";
import ComboboxChipList from "../ComboboxChipList";
import ComboboxClient from "./ComboboxClient";
import { type ActionType, ComboboxSearchableProvider } from "./ComboboxSearchableContext";
import SearchableComboboxList, { SearchableComboboxListProps } from "./SearchableComboboxList";
import ComboboxChipsInputSearchable from "./ComboboxChipsInputSearchable";


type ComboboxSearchableProps =  {
  messages: SearchableComboboxListProps
  placeholder: string;
  name: string;
  theme?: themeType;
  action: ActionType
};
const themeStyles = {
  light: `border-gray-400 text-white placeholder:text-gray-200`,
  dark: `border-gray-800 text-black placeholder:text-gray-900`,
};

async function ComboboxSearchable({
  messages,
  placeholder,
  name,
  theme = "light",
  action
}: ComboboxSearchableProps) {
  return (
    <ComboboxSearchableProvider action={action} name={name}>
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
          <ComboboxChipsInputSearchable
            placeholder={placeholder}
            className="placeholder:text-gray-200"
          />
        </ComboboxChips>
        <ComboboxContent className="border border-gray-400">
            <SearchableComboboxList {...messages}/>
        </ComboboxContent>
      </ComboboxClient>
    </ComboboxSearchableProvider>
  );
}

export default ComboboxSearchable;
