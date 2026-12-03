import Logo from "@/public/logo-v.png";

export default function Footer() {
    return (
        <footer className="mt-auto border-t border-leaf/30 bg-navy text-white">
            <div className="container mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                    <img src={Logo.src} alt="Future Labs Africa" className="mb-5 h-36 w-auto" />                 
                    <p className="max-w-sm text-sm leading-7 text-white/70">
                        We are shaping the next generation of African AI and tech talent through
                        world-class training, innovation, and digital empowerment.
                    </p>
                </div>

                <div>
                    <h2 className="mb-5 text-sm font-semibold uppercase tracking-widest text-green">Explore</h2>
                    <ul className="space-y-3 text-sm text-white/70">
                        <li><a href="/" className="transition-colors hover:text-green">Home</a></li>
                        <li><a href="/about" className="transition-colors hover:text-green">Programs</a></li>
                        <li><a href="/collaborations" className="transition-colors hover:text-green">Collaborations</a></li>
                        <li><a href="/partners" className="transition-colors hover:text-green">Partners</a></li>
                        <li><a href="/services" className="transition-colors hover:text-green">Team</a></li>
                    </ul>
                </div>

                <div>
                    <h2 className="mb-5 text-sm font-semibold uppercase tracking-widest text-green">Contact</h2>
                    <ul className="space-y-4 text-sm text-white/70">
                        <li className="flex items-center gap-3">
                            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-leaf" fill="none" stroke="currentColor" strokeWidth="1.8">
                                <rect x="3" y="5" width="18" height="14" rx="2" />
                                <path d="m3 7 9 6 9-6" />
                            </svg>
                            <a href="mailto:futurelabs1@gmail.com" className="transition-colors hover:text-green">futurelabs1@gmail.com</a>
                        </li>
                        <li className="flex items-center gap-3">
                            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-leaf" fill="none" stroke="currentColor" strokeWidth="1.8">
                                <path d="M7 3h3l2 5-2 1.5a15 15 0 0 0 4.5 4.5L16 12l5 2v3c0 1.1-.9 2-2 2C10.7 19 5 13.3 5 6c0-1.7.8-3 2-3Z" />
                            </svg>
                            <a href="tel:+254713182853" className="transition-colors hover:text-green">+254 713 182853</a>
                        </li>
                        <li className="flex items-start gap-3">
                            <svg aria-hidden="true" viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0 text-leaf" fill="none" stroke="currentColor" strokeWidth="1.8">
                                <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
                                <circle cx="12" cy="10" r="2.5" />
                            </svg>
                            <span>Nyeri, Kenya<br />Nairobi, Kenya</span>
                        </li>
                    </ul>
                </div>

                <div>
                    <h2 className="mb-5 text-sm font-semibold uppercase tracking-widest text-green">Follow Us</h2>
                    <p className="mb-5 text-sm leading-6 text-white/70">Connect with Future Labs Africa on social media.</p>
                    <div className="flex items-center gap-3">
                        <span role="img" aria-label="Instagram" className="rounded-full border border-leaf/40 bg-slate p-2 text-leaf transition-colors hover:bg-green hover:text-navy">
                            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                                <rect x="3" y="3" width="18" height="18" rx="5" />
                                <circle cx="12" cy="12" r="4" />
                                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                            </svg>
                        </span>
                        <span role="img" aria-label="Facebook" className="rounded-full border border-leaf/40 bg-slate p-2 text-leaf transition-colors hover:bg-green hover:text-navy">
                            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                                <path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V13h2.8v8h3.4Z" />
                            </svg>
                        </span>
                        <span role="img" aria-label="LinkedIn" className="rounded-full border border-leaf/40 bg-slate p-2 text-leaf transition-colors hover:bg-green hover:text-navy">
                            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                                <path d="M5.2 3.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM3.6 9h3.2v11H3.6V9Zm5.2 0h3.1v1.5h.1c.4-.8 1.5-1.8 3.1-1.8 3.3 0 3.9 2.2 3.9 5V20h-3.2v-5.6c0-1.3 0-2.9-1.8-2.9s-2 1.4-2 2.8V20H8.8V9Z" />
                            </svg>
                        </span>
                        <span role="img" aria-label="X" className="rounded-full border border-leaf/40 bg-slate p-2 text-leaf transition-colors hover:bg-green hover:text-navy">
                            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                                <path d="M18.9 3H22l-6.8 7.8L23.2 21h-6.3L12 14.8 6.6 21H3.5l7.3-8.4L3 3h6.4l4.4 5.8L18.9 3Zm-1.1 16h1.7L8.4 4.9H6.6L17.8 19Z" />
                            </svg>
                        </span>
                    </div>
                </div>
            </div>

            <div className="border-t border-white/10">
                <div className="container mx-auto max-w-7xl px-6 py-5 text-center text-sm text-white/60">
                    <p>&copy; {new Date().getFullYear()} Future Labs. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );

}