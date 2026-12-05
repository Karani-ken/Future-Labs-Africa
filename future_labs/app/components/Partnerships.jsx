import Image from "next/image";

const partners = [
  {
    name: "PC Kinyanjui Technical Training Institute",
    role: "Technical Training Partner",
    logo: null, // e.g. "/partners/pckttti.png"
    initials: "PK",
  },
  {
    name: "Premier College of Social Work and Community Development",
    role: "Training & Community Development Partner",
    logo: null, // e.g. "/partners/premier.png"
    initials: "PC",
  },
];

export default function PartnershipSection() {
  return (
    <section id="collaborations" className="bg-white py-20">
      <div className="container mx-auto max-w-7xl px-6">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-green">
            Collaborations &amp; Partnerships
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl lg:text-5xl">
            University &amp; Institution Partnerships
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            We collaborate with leading educational institutions across Kenya to
            expand access to quality tech education and create pathways for
            student success.
          </p>
        </div>

        {/* Partner cards */}
        <div className="mx-auto mt-14 grid max-w-4xl gap-8 md:grid-cols-2">
          {partners.map((partner) => (
            <article
              key={partner.name}
              className="group flex flex-col items-center rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-lg shadow-black/5 transition-all duration-300 hover:-translate-y-1 hover:border-leaf hover:shadow-xl"
            >
              {/* Logo or initials fallback */}
              <div className="relative grid h-24 w-24 place-items-center overflow-hidden rounded-full bg-navy/5 ring-4 ring-leaf/20 transition-all group-hover:ring-leaf/50">
                {partner.logo ? (
                  <Image
                    src={partner.logo}
                    alt={`${partner.name} logo`}
                    fill
                    className="object-contain p-3"
                  />
                ) : (
                  <span className="text-2xl font-bold text-navy">
                    {partner.initials}
                  </span>
                )}
              </div>

              <h3 className="mt-6 text-xl font-bold leading-snug text-navy">
                {partner.name}
              </h3>

              <span className="mt-4 inline-block rounded-full bg-leaf/15 px-4 py-1.5 text-sm font-semibold text-navy">
                {partner.role}
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}