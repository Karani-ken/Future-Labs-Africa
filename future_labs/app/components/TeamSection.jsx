export const TEAM = [
    { name: "Allan Maina Mwangi", role: "Managing Director", photo: "/team/md.jpeg", position: "64% top", bio: "Oversees day-to-day operations, implements company strategy, and ensures business objectives are achieved efficiently." },
    { name: "Captain John Mukoma", role: "Director", photo: "/team/captain.jpg", bio: "Provides independent leadership to the board, coordinates board activities, and ensures effective governance and oversight." },
    { name: "Jonathan Ndambuki", role: "CEO", photo: "/team/ceo.jpg", bio: "Provides strategic leadership, sets the organization's vision, and oversees long-term growth and organizational performance." },
    { name: "Daniel Kitheka", role: "Head of Training", photo: "/team/daniel.jpg", bio: "Leads staff development by designing, implementing, and overseeing training programs to build skills and boost performance." },
    { name: "Kenneth Karani", role: "Technical Trainer", photo: "/team/ken.jpg", bio: "Delivers hands-on technical training in software development, guiding learners from fundamentals to real-world projects." },
    { name: "Rose Nyokabi", role: "Customer Service Trainer", photo: "/team/rose.jpg", bio: "Trains learners in customer care and communication skills, preparing them to deliver outstanding service experiences." },
    { name: "Brian Kahindi", role: "Head of Marketing and Recruitment", photo: "/team/brian.jpeg", bio: "Leads marketing strategy and recruitment initiatives to attract talent, grow the brand, and connect learners with opportunities." },
];

function TeamSocialIcons() {
    return (
        <div aria-label="Social media" className="mt-5 flex items-center gap-3">
            <a href="#" aria-label="LinkedIn" title="LinkedIn" className="grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-white/10 text-white transition-all duration-200 hover:scale-110 hover:bg-leaf hover:text-navy">
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                    <path d="M5.2 8.6H2.4V21h2.8V8.6ZM3.8 7.4a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.4ZM21.6 13.9c0-3.7-2-5.5-4.7-5.5-2.2 0-3.2 1.2-3.7 2V8.6h-2.8V21h2.8v-6.1c0-1.6.3-3.2 2.4-3.2s2.1 1.9 2.1 3.3V21h2.8l1.1-7.1Z" />
                </svg>
            </a>
            <a href="#" aria-label="Instagram" title="Instagram" className="grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-white/10 text-white transition-all duration-200 hover:scale-110 hover:bg-leaf hover:text-navy">
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current stroke-2">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
                </svg>
            </a>
            <a href="#" aria-label="Facebook" title="Facebook" className="grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-white/10 text-white transition-all duration-200 hover:scale-110 hover:bg-leaf hover:text-navy">
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                    <path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V13h2.8v8h3.4Z" />
                </svg>
            </a>
            <a href="#" aria-label="X" title="X" className="grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-white/10 text-white transition-all duration-200 hover:scale-110 hover:bg-leaf hover:text-navy">
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                    <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.8 5.7 22H2.5l7.3-8.4L1.8 2h6.5l4.5 6.7L18.9 2Zm-1.1 18h1.7L7.3 3.9H5.5L17.8 20Z" />
                </svg>
            </a>
        </div>
    );
}

function TeamCard({ member }) {
    return (
        <article className="relative w-full max-w-xs pt-24 sm:w-72">
            {/* Circular photo, navy border merges into the card */}
            <div className="absolute left-1/2 top-0 z-10 h-44 w-44 -translate-x-1/2 overflow-hidden rounded-full border-[6px] border-navy bg-gray-200">
                <img
                    src={member.photo}
                    alt={member.name}
                    className="h-full w-full object-cover"
                    style={{ objectPosition: member.position || "center top" }}
                />
            </div>

            {/* Card body: big curve on top-right and bottom-left, near-square on the other two */}
            <div className="flex h-full min-h-[22rem] flex-col items-center rounded-tl-md rounded-tr-[3rem] rounded-br-md rounded-bl-[5rem] bg-navy px-7 pb-10 pt-20 text-center text-white shadow-xl shadow-black/20 transition-transform duration-300 hover:-translate-y-2">
                <h3 className="text-lg font-bold uppercase tracking-wide">
                    {member.name}
                </h3>
                <p className="mt-1 text-sm font-semibold uppercase tracking-wider text-leaf">
                    {member.role}
                </p>
                <p className="mt-4 flex-1 text-sm leading-6 text-white/75">
                    {member.bio}
                </p>
                <TeamSocialIcons />            
            </div>
        </article>
    );
}

export default function TeamSection() {
    return (
        <section id="team" className="bg-[#f5f5f7] py-20">
            <div className="container mx-auto max-w-7xl px-6">
                {/* Heading */}
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-3xl font-bold uppercase tracking-wide text-navy sm:text-4xl">
                        Our Team
                    </h2>
                    <div className="mx-auto mt-4 flex w-24 flex-col items-center gap-1">
                        <span className="h-px w-full bg-navy" />
                        <span className="h-px w-2/3 bg-navy" />
                    </div>
                    <p className="mt-6 text-base leading-7 text-gray-600 sm:text-lg">
                        Experienced leaders committed to nurturing Africa's tech talent and driving digital transformation across the continent.
                    </p>
                </div>

                {/* Cards: wraps and centers the last row (5 members = 3 + 2) */}
                <div className="mt-20 flex flex-wrap justify-center gap-x-8 gap-y-16">
                    {TEAM.map((member) => (
                        <TeamCard key={member.name} member={member} />
                    ))}
                </div>
            </div>
        </section>
    );
}