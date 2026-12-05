export const COMPANIES = [
    "Microsoft", "Safaricom", "Equity Bank", "Absa Bank", "Stanbic Bank", "NCBA Group",
    "United Nations", "Braintrust", "KETRACO", "Stellantis", "Kyosk", "Workpay",
    "Cerebri AI", "Paystey", "Pesaflow", "BitNorm", "Cloudoon", "Systech",
    "BRINKS", "Franklin Street", "Evidence Action", "EldoHub", "eMobilis", "Forage",
];

const fadeMask = {
    maskImage:
        "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
    WebkitMaskImage:
        "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
};

function CompanyList({ hidden = false }) {
    return (
        <ul className="flex shrink-0 items-center" aria-hidden={hidden}>
            {COMPANIES.map((company, index) => (
                <li
                    key={company}
                    className={`whitespace-nowrap px-8 text-2xl font-bold tracking-tight sm:px-12 sm:text-3xl ${index % 3 === 0 ? "text-[#16a30d]" : "text-[#7b80a3]"
                        }`}
                >
                    {company}
                </li>
            ))}
        </ul>
    );
}

export default function HiringPartnersSection() {
    return (
        <section id="partners" className="bg-gradient-to-b from-[#f7f9ff] to-[#ebf0ff] py-20 sm:py-24">
            {/* Intro */}
            <div className="mx-auto max-w-4xl px-6 text-center">
                <p className="mb-5 text-sm font-bold uppercase tracking-[0.35em] text-[#16a30d]">
                    Hiring Partners
                </p>
                <h2 className="text-3xl font-extrabold tracking-tight text-[#0a0a2a] sm:text-4xl lg:text-5xl">
                    Companies that <span className="text-[#16a30d]">hired our graduates</span>
                </h2>
                <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-[#4a5578] sm:text-xl sm:leading-9">
                    Leading organizations across Africa and globally trust Future Labs
                    Africa graduates to drive their technology initiatives.
                </p>
            </div>

            {/* Scrolling company names */}
            <div
                className="marquee mt-14 overflow-hidden border-t border-[#c9cfe3] py-10"
                style={fadeMask}
            >
                <div className="marquee-track flex w-max">
                    <CompanyList />
                    <CompanyList hidden />
                </div>
            </div>

            {/* More companies */}
            <p className="mx-auto mt-6 max-w-4xl px-6 text-center text-lg leading-9 text-[#4a5578] sm:text-xl">
                <strong className="font-bold text-[#0a0a2a]">And 75+ more companies</strong>{" "}
                including Agnipank Energy, CreativeGeeks, Nathan Digital, Serianu, and
                many others across diverse industries.
            </p>
        </section>
    );
}