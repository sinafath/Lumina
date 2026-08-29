type ArrowButtonProps = {
    children: string;
    className?: string;
};

export function AsSeenInSection() {
    return (
        <>
            <div className="relative flex w-full flex-col items-start border border-[#AAA]">
                <button className="flex h-[43px] w-full cursor-pointer items-center justify-center overflow-hidden px-3 text-center text-lg text-white">
                    As seen in
                </button>
                <div className="flex h-[43px] w-full items-start">
                    <div className="flex h-full w-full items-center justify-center rounded-sm bg-[#1A1A1A] px-4">
                        <img
                            src="/Image6.png"
                            className="w-[94px] h-6 max-w-none"
                            alt="image 6"
                        />
                    </div>
                </div>
                <div className="flex w-full items-center justify-center">
                    <div className="flex justify-center gap-1 p-3">
                        {[0, 1, 2, 3].map((dot) => <span key={dot} className="h-2.5 w-2.5 rounded-full border border-[#AAA]" />)}
                    </div>
                </div>
            </div>
            <div className="flex min-h-[43px] w-full items-center justify-center overflow-hidden border-x border-b border-[#AAA] px-3 py-2 text-center text-base">
                Trusted by <span className="mx-1 text-[#F4B942]">12,000+</span> discerning travelers
            </div>
        </>
    );
}

export function HeroSection() {
    return (
        <div className="flex w-full flex-col items-start justify-center border border-[#AAA] bg-linear-[180deg,rgba(51,51,51,0.200%,rgba(12,12,12,0.20)100%)]">
            <div className="flex w-full flex-col items-start gap-3 p-3">
                <p className="max-w-full text-3xl leading-tight text-white sm:text-4xl">
                    Discover Extraordinary Moments
                </p>
                <p className="max-w-full text-lg leading-tight text-[#EBEBEA] sm:text-xl">
                    Experiences crafted for those who seek more
                </p>
                <button className="flex max-w-full cursor-pointer flex-wrap items-center justify-center gap-2 rounded-lg bg-[#E8C670] px-2 py-3 text-base text-[#1A1A1A]">
                    <p className="text-[#1A1A1A]">
                        Explore Experiences
                    </p>
                    <svg
                        width="45"
                        height="15"
                        viewBox="0 0 45 15"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-11 relative "
                    >
                        <path
                            d="M44.7071 8.07106C45.0976 7.68054 45.0976 7.04737 44.7071 6.65685L38.3431 0.292885C37.9526 -0.0976396 37.3195 -0.0976396 36.9289 0.292885C36.5384 0.683409 36.5384 1.31657 36.9289 1.7071L42.5858 7.36395L36.9289 13.0208C36.5384 13.4113 36.5384 14.0445 36.9289 14.435C37.3195 14.8255 37.9526 14.8255 38.3431 14.435L44.7071 8.07106ZM0 7.36395L0 8.36395H44V7.36395V6.36395H0L0 7.36395Z"
                            fill="#1A1A1A"
                        />
                    </svg>
                </button>
            </div>
            <div className="relative flex w-full flex-col items-center justify-center gap-2.5 border-t border-[#AAA] p-3">
                <img
                    src="/Image3.png"
                    className="h-36 w-full object-cover sm:h-44"
                    alt="image 3"
                />
                <div className="absolute left-6 top-6 h-[25px] w-[25px]">
                    <div className="rounded-[25px] border border-[#EBEBEA] w-[25px] h-[25px] absolute left-0 top-0"></div>
                    <div className="w-3.5 h-3.5 absolute left-5 top-1.5"></div>
                </div>
            </div>
        </div>
    );
}
function ArrowButton({ children, className = "" }: ArrowButtonProps) {
    return (
        <button className={`cursor-pointer flex py-2 px-3 justify-center items-center gap-2 rounded-lg bg-[#E8C670] text-[#1A1A1A] text-lg ${className}`}>
            {children}
            <svg
                width="37"
                height="15"
                viewBox="0 0 37 15"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-9 relative "
            >
                <path
                    d="M36.7071 8.07106C37.0976 7.68054 37.0976 7.04737 36.7071 6.65685L30.3431 0.292885C29.9526 -0.0976396 29.3195 -0.0976396 28.9289 0.292885C28.5384 0.683409 28.5384 1.31657 28.9289 1.7071L34.5858 7.36395L28.9289 13.0208C28.5384 13.4113 28.5384 14.0445 28.9289 14.435C29.3195 14.8255 29.9526 14.8255 30.3431 14.435L36.7071 8.07106ZM0 7.36395L0 8.36395H36V7.36395V6.36395H0L0 7.36395Z"
                    fill="#1A1A1A"
                />
            </svg>
        </button>
    );
}


export function SearchPanel() {
    return (
        <section className="border border-[#AAAAAA] bg-[#333] p-3 flex flex-col gap-5">
            <div className="flex flex-col gap-4">
                {["Where", "When", "Guests"].map((label) => (
                    <button key={label} className="border-b border-[#AAAAAA] pb-2 text-left text-lg text-[#EBEBEA]">
                        {label}
                    </button>
                ))}
            </div>
            <ArrowButton className="self-end">search</ArrowButton>
        </section>
    );
}

export function Hero() {
    return (
        <section className="bg-linear-to-b from-[#333333] to-[#0c0c0c] p-3">
            <div className="flex flex-col items-start gap-3">
                <h1 className="text-4xl text-white">Discover Extraordinary Moments</h1>
                <p className="text-xl text-[#EBEBEA]">Experiences crafted for those who seek more</p>
                <ArrowButton>Explore Experiences</ArrowButton>
            </div>
            <div className="relative mt-3 border-t border-[#AAA] pt-3">
                <img src="/Image3.png" className="h-36 w-full object-cover" alt="A curated Lumina experience" />
            </div>
        </section>
    );
}

type ExperienceCardProps = {
    title: string;
    details: string;
    image: string;
    rating?: string;
    action?: string;
};

export function ExperienceCard({ title, details, image, rating, action }: ExperienceCardProps) {
    return (
        <section className="border border-[#AAA]">
            <div className="flex items-start justify-between gap-3 p-3">
                <h2 className="text-lg text-white">{title}</h2>
                {action ? <span className="text-base text-[#E8C670]">{action} →</span> : rating ? <span className="text-base text-[#F4B942]">{rating}</span> : null}
                <p className="absolute -z-10">{details}</p>
            </div>
            <div className="border-t border-[#AAA] p-3">
                <p className="mb-2 text-base text-[#EBEBEA]">{details}</p>
                <img src={image} className="h-[283px] w-full object-cover" alt={title} />
            </div>
        </section>
    );
}

export function CarouselDots({ dashed = false }: { dashed?: boolean }) {
    return (
        <div className={`flex justify-center gap-1 border-x border-b p-3 ${dashed ? "border-dashed border-[#AAA]" : "border-[#AAA]"}`} aria-label="Carousel pagination">
            {[0, 1, 2, 3].map((dot) => <span key={dot} className="h-2.5 w-2.5 rounded-full border border-[#AAA]" />)}
        </div>
    );
}

export function Testimonial() {
    return (
        <section>
            <div className="border border-[#AAA] bg-linear-to-br from-[#1A1A1A] to-[#4E4E4E] p-3">
                <div className="flex flex-col gap-3 p-4">
                    <div>
                        <p className="text-lg text-white">Sophia Laurent</p>
                        <p className="text-base text-[#EBEBEA]">CEO &amp; Founder, Lumière Paris</p>
                    </div>
                    <p className="text-base text-white">Lumina didn&apos;t just organize a trip — they created a memory I&apos;ll cherish forever. The private chef&apos;s dinner in the vineyards of Tuscany was flawless from start to finish.</p>
                    <p className="text-base text-[#D5D5D5]">Tuscany, Italy — June 2025</p>
                </div>
            </div>
            <CarouselDots />
        </section>
    );
}

export function TrustFeature() {
    return (
        <section>
            <div className="flex w-full min-h-[141px] flex-col items-center justify-center gap-4 border border-dashed border-[#AAA] bg-[#1A1A1A] p-3 text-center">
                <span className="text-3xl text-[#666]">✓</span>
                <h2 className="text-lg text-white">Flawless</h2>
                <p className="text-base text-[#EBEBEA]">white-glove concierge service and seamless booking experience.</p>
            </div>
            <CarouselDots dashed />
        </section>
    );
}

export function HostForm() {
    return (
        <section className="border border-[#AAA] p-3 w-full">
            <h2 className="text-2xl text-white">Become a Host</h2>
            <form className="mt-4 flex flex-col gap-5">
                {["Name", "Type of Experience", "Email"].map((label) => (
                    <label key={label} className="border-b border-[#AAA] pb-2 text-base text-[#EBEBEA]">{label}<input aria-label={label} className="block w-full bg-transparent outline-none" /></label>
                ))}
                <label className="flex h-[72px] items-start border-b border-[#AAA] text-base text-[#EBEBEA]">Description<textarea aria-label="Description" className="block h-full w-full resize-none bg-transparent outline-none" /></label>
                <ArrowButton>Submit</ArrowButton>
            </form>
        </section>
    );
}

const footerGroups = [
    ["Shop", "All Experiences", "Destinations", "Private Escapes", "Seasonal Journeys"],
    ["Learn", "Journal", "Travel Guides", "Our Curators", "Stories"],
    ["Company", "About Us", "Careers", "Press", "Contact"],
    ["Support", "Help Center", "Safety & Trust", "Privacy Policy", "Terms of Service"],
];

export function Footer() {
    return (
        <footer className="border border-[#AAA] p-3 w-full">
            <div className="mb-4">
                <div className="text-xl font-bold text-[#F4B942]">Lumina</div>
                <p className="mt-2 text-base text-white">Extraordinary moments, impeccably curated.</p>
            </div>
            <div className="flex flex-col gap-2">
                {footerGroups.map(([title, ...links]) => (
                    <section key={title} className="border border-[#AAA] p-2">
                        <h2 className="text-xl text-white">{title}</h2>
                        <div className="mt-2 flex flex-col gap-2">{links.map((link) => <p key={link} className="text-base text-[#D5D5D5]">{link}</p>)}</div>
                    </section>
                ))}
            </div>
            <div className="mt-3 border-t border-[#AAA] pt-3 text-center text-base text-white">© 2026 Lumina Experiences. All rights reserved. Dubai</div>
        </footer>
    );
}
