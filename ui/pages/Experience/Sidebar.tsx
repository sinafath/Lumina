// import { Input } from "@/ui/components/Input";
// import { Inputs } from "@/ui/features/SearchForm"
// import { DetailsRow, Rating } from "@/ui/components/Card";
// import  { Button } from "@/ui/components/Buttons";
// import { getCurrentDictionary } from "@/ui/lib/i18n/dictionaries";
// import { SimpleFormSearchContainer } from "@/ui/features/SearchForm/FormUrl";

// async function SideBar() {
//     const {
//         dictionary: {
//             common: { when, guests },
//             experience: {
//                 title: experienceTitle,
//                 fromPrice,
//                 book,
//             },
//         },
//     } = await getCurrentDictionary();

//     return (
//         <SimpleFormSearchContainer
//             className={"xl:flex-col border-t gap-4  bg-transparent xl:gap-5 lg:flex-col"}>
//             <div className="flex flex-col gap-1">
//                 <h2 className="text-2xl text-white md:text-[1.75rem]">{experienceTitle}</h2>
//                 <DetailsRow>
//                     <Rating>★ 4.98 (33)</Rating>
//                     <p className="text-gray-400">{fromPrice}</p>
//                 </DetailsRow>
//             </div>
//             <Inputs>
//                 {[when, guests].map((label) => (
//                     <Input key={label} placeholder={label} name={label} />
//                 ))}
//             </Inputs>
//             <Button
//                 hasArrowIcon
//                 className="self-end xl:self-start xl:w-full lg:self-start mt-0"
//             >
//                 {book}
//             </Button>
//         </SimpleFormSearchContainer>
//     );
// }

// export default SideBar;
