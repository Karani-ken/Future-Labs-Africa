import Logo from "@/public/logo-tag.png";

const navLinks = [
    { href: "/#home", label: "Home" },
    { href: "/#programs-heading", label: "Our Programs" },
    { href: "/#collaborations", label: "Collaborations" },
    { href: "/#partners", label: "Partners" },
    { href: "/#team", label: "Team" },
];

export default function Navbar() {
    return (
        <nav aria-label="Main navigation" className="bg-navy py-3 text-white">
            <div className="container mx-auto flex items-center justify-between px-4 sm:px-6">
                <a href="/" aria-label="Future Labs Africa home" className="shrink-0">
                    <img src={Logo.src} alt="Future Labs Africa" className="h-12 w-auto sm:h-14" />
                </a>

                <ul className="hidden items-center gap-7 lg:flex">
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            <a href={link.href} className="transition-colors hover:text-leaf focus-visible:text-leaf">
                                {link.label}
                            </a>
                        </li>
                    ))}
                    <li>
                        <a href="/#contact" className="rounded-lg bg-leaf px-4 py-2 font-semibold text-navy transition-colors hover:bg-green focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green">
                            Contact
                        </a>
                    </li>
                </ul>

                <details className="relative lg:hidden">
                    <summary
                        aria-controls="mobile-nav-menu"
                        className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-lg border border-white/20 transition-colors hover:bg-slate focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green [&::-webkit-details-marker]:hidden"
                    >
                        <span className="sr-only">Toggle navigation menu</span>
                        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </summary>
                    <ul
                        id="mobile-nav-menu"
                        className="absolute right-0 top-full z-50 mt-3 flex min-w-56 flex-col gap-1 rounded-xl border border-white/10 bg-navy p-3 shadow-xl"
                    >
                        {navLinks.map((link) => (
                            <li key={link.href}>
                                <a href={link.href} className="block rounded-lg px-4 py-3 transition-colors hover:bg-slate hover:text-leaf focus-visible:bg-slate focus-visible:text-leaf">
                                    {link.label}
                                </a>
                            </li>
                        ))}
                        <li>
                            <a href="/#contact" className="mt-1 block rounded-lg bg-leaf px-4 py-3 font-semibold text-navy transition-colors hover:bg-green">
                                Contact
                            </a>
                        </li>
                    </ul>
                </details>
            </div>
        </nav>
    );
}