import { Lumina } from "@/ui/components/Icons";

const links = ["Journal", "Experiences", "Destinations"]

 function Header() {
    return (
        <header className="flex items-center justify-between border border-gray-400 bg-gray-900 p-3 lg:p-4 w-full">
            <Lumina />
            <div className="flex items-center gap-4">
                <div className=" hidden xl:flex items-center gap-3 ">
                    {links.map((link) => (<p key={link} className="text-gray-200 font-googleSans text-lg">
                        {link}
                    </p>))}
                </div>
                <button aria-label="Open menu" className="flex w-6 flex-col gap-1.5">
                    {[1, 2, 3].map((id) => (<span key={id} className="h-0.5 w-full bg-white" />))}
                </button>
            </div>
        </header>
    );
}

export default Header