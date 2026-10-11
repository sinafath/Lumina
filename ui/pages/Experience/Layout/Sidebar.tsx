"use client";
import { Input } from "@/ui/components/Input";
import { Inputs, SearchPanelContainer } from "@/ui/pages/_share/Form"
import { H2 } from "@/ui/components/Titltes";
import ButtonForm from "../../Search/SearchButton/Styles";

function SideBar() {
    return (
            <SearchPanelContainer  isOpen={true}
                className={"xl:flex-col border-t gap-4  bg-transparent xl:gap-5 lg:flex-col"}>
                <H2 >Private Sunset Yacht</H2>
                <Inputs>
                    {["When", "Guests"].map((label) => (
                        <Input key={label} placeholder={label} name={label} />
                    ))}
                </Inputs>
                <ButtonForm className="xl:w-full lg:self-start mt-0 ">
                    Book This Experience
                </ButtonForm>
            </SearchPanelContainer>
    );
}
;

export default SideBar