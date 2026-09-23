 function IconLumia() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="111" height="26" viewBox="0 0 111 26" fill="none">
            <path d="M0.5 24.96V0.959999H3.77V23.13H12.92L12.68 24.96H0.5Z" fill="#F4B942" stroke="#F4B942" strokeMiterlimit="10" />
            <path d="M20.3096 8.93C21.0696 12.65 19.7496 28.4 25.5696 21.36C32.5096 12.96 27.5096 10.74 28.1696 8.93H31.3496V24.96C29.3896 24.89 28.4696 25.59 28.2196 23.08C15.2396 30.98 16.9796 17.23 17.1396 8.92H20.3196H20.3096V8.93Z" fill="#F4B942" stroke="#F4B942" strokeMiterlimit="10" />
            <path d="M47.4198 24.96C46.5998 21.61 51.1598 11.2 42.5298 11.2C38.5898 11.2 40.8998 23.3 40.2698 24.96H37.0898V8.93C39.0498 9 39.9698 8.3 40.2198 10.81C42.9998 8.88 48.3698 6.9 50.1698 11.04C62.9198 2.56 61.0098 16.97 60.9198 24.96H57.7398C56.8498 22.15 60.9098 9.89 54.0598 10.86C48.1498 11.7 51.3498 21.83 50.5898 24.96H47.4098H47.4198Z" fill="#F4B942" stroke="#F4B942" strokeMiterlimit="10" />
            <path d="M68.0599 0.700001L70.2299 2.83L68.0599 4.96L65.9199 2.83L68.0599 0.700001ZM66.5099 24.96V8.93H69.6899V24.96H66.5099Z" fill="#F4B942" stroke="#F4B942" strokeMiterlimit="10" />
            <path d="M86.4599 24.96C85.6999 21.24 90.9899 8.45 81.0699 11.2C76.7199 12.41 79.2599 23.15 78.5999 24.96H75.4199V8.93C77.4099 9.01 78.2899 8.29 78.5299 10.81C91.5499 2.95 89.7799 16.6 89.6399 24.97H86.4599V24.96Z" fill="#F4B942" stroke="#F4B942" strokeMiterlimit="10" />
            <path d="M107.71 23.3C110.82 23.22 109.4 23.41 110.09 23.22C110.22 25.71 103.82 26.15 103.52 23.18C92.1505 31.08 89.6805 13.61 103.21 16.01C104.22 10.15 100.64 9.64 96.0305 11.81L95.4705 10.31C112.29 3.54 103.06 16.91 107.71 23.29V23.3ZM103.31 22.1C103.26 20.86 103.21 19.2 103.22 17.27C94.4505 15.73 95.7305 26.65 103.31 22.1Z" fill="#F4B942" stroke="#F4B942" strokeMiterlimit="10" />
        </svg>
    );
}
const links = ["Journal", "Experiences", "Destinations"]

 function Header() {
    return (
        <header className="flex items-center justify-between border border-[#AAA] bg-[#333] p-4 w-full">
            <IconLumia />
            <div className="flex items-center gap-4">
                <div className=" hidden xl:flex items-center gap-3 ">
                    {links.map((link) => (<p key={link} className="text-[#EBEBEA] font-googleSans text-lg">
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
export {IconLumia}

export default Header