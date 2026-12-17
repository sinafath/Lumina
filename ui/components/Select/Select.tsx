import {
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectValue,
} from "@/ui/components/Base/select";
import SelectBaseControlled from "./SelectBaseControlled";
import SelectTriggerStyled from "./SelectTriggerStyled";
import type { themeType } from "../Input/theme";

export type SelectDemoProps = {
  color?: themeType;
  placeholder?: string;
  name: string;
  disabled?: boolean;
  isDisabled?: boolean;
  items?: readonly {
    label: string;
    value: string;
  }[];
};

const colorStyles = {
  white: "border-gray-400 text-white placeholder:text-gray-200",
  black: "border-gray-800 text-black placeholder:text-gray-900"
}
const colorSelectedValue = {
  white: "text-gray-200",
  black: "black"
}
const colorSelectContent = {
  white: "border border-gray-400 ",
  black: "border bg-primary-200 border-gray-900"
}
const colorSelectedItem = {
  black: `text-gray-900 hover:text-black  
              focus:text-black not-data-[variant=destructive]:focus:**:text-black 
              data-focused:bg-primary-300 data-focused:text-black focus:bg-transparent `,
  white: ""
}
function Select({ color = "white", placeholder = "", name, items = [], disabled, isDisabled }: SelectDemoProps) {
  return (
    <SelectBaseControlled
      name={name}
      placeholder={placeholder}
      disabled={disabled}
      isDisabled={isDisabled}
      className="w-full lg:h-8.75"
    >
      <SelectTriggerStyled
        color={color}
      >
        <SelectValue className={colorSelectedValue[color]} />
      </SelectTriggerStyled>
      <SelectContent className={colorSelectContent[color]}>
        <SelectGroup>
          {items.map((item) => (
            <SelectItem className={colorSelectedItem[color]}
              key={item.value} id={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </SelectBaseControlled>
  );
}

export default Select;
