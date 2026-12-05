import Image from "next/image";
import MOU from "@/public/assets/MOU-2.jpg";
import image1 from "@/public/assets/customer-service.jpg";
import image2 from "@/public/assets/Group-photo.jpg";
import image3 from "@/public/assets/customer-service-trainer.jpg";
import handsOn from "@/public/assets/hand-on.jpg";
import graduation from "@/public/assets/graduation.jpg";
// Each inner array is one column of the staggered layout.
// "height" controls the card height, "offset" pushes the column down on desktop.
const columns = [   
  {
    offset: "lg:mt-24",
    items: [
      {
        src: MOU.src,
        title: "MOU Signing",
        caption: "Formalizing our partnership with a technical training institute.",
        height: "h-80 lg:h-[26rem]",
      },
    ],
  },
  {
    offset: "lg:mt-8",
    items: [
      {
        src: image1.src,
        title: "Training Session",
        caption: "Hands-on software development practice in the lab.",
        height: "h-64 lg:h-72",
      },
      {
        src: image3.src,
        title: "Mentorship",
        caption: "Industry mentors guiding our learners one on one.",
        height: "h-56 lg:h-64",
      },
    ],
  },
  {
    offset: "lg:mt-0",
    items: [
      {
        src: image2.src,
        title: "Community Impact",
        caption: "Taking digital skills to the communities we serve.",
        height: "h-72 lg:h-80",
      },
      {
        src: handsOn.src,
        title: "Hands on training",
        caption: "Meeting students and faculty at partner institutions.",
        height: "h-56 lg:h-64",
      },
    ],
  },
  {
    offset: "lg:mt-16",
    items: [
      {
        src: graduation.src,
        title: "Graduation & success",
        caption: "Celebrating graduates ready to join the tech workforce.",
        height: "h-80 lg:h-[28rem]",
      },
    ],
  },
];

function GalleryCard({ src, title, caption, height }) {
  return (
    <figure
      className={`group relative w-full overflow-hidden rounded-xl bg-white/5 shadow-xl shadow-black/40 ${height}`}
    >
      <Image
        src={src}
        alt={title}
        fill
        sizes="(min-width: 1024px) 25vw, 50vw"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />

      {/* Gradient so the text is always readable */}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent px-4 pb-4 pt-16">
        <figcaption>
          <h3 className="text-base font-semibold text-white">{title}</h3>
          <p className="mt-1 text-xs leading-5 text-white/80 sm:text-sm">
            {caption}
          </p>
        </figcaption>
      </div>
    </figure>
  );
}

export default function GallerySection() {
  return (
    <section className="bg-[#050816] py-20 text-white">
      <div className="container mx-auto max-w-7xl px-6">
        {/* Intro */}
        <div className="max-w-xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-green">
            Our Journey Together
          </p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Partnership Moments
          </h2>
          <p className="mt-6 text-base leading-7 text-white/70 sm:text-lg sm:leading-8">
            Celebrating our collaborations through MOU signings, training
            sessions, and community impact. Every photo captures a step in
            building stronger pathways for learners, from the first handshake
            with a partner institution to the day our graduates step into their
            careers.
          </p>
          <a
            href="#contact"
            className="mt-8 inline-block rounded-lg bg-leaf px-6 py-3 font-semibold text-navy transition-colors hover:bg-green"
          >
            Partner With Us
          </a>
        </div>

        {/* Staggered gallery */}
        <div className="mt-14 grid grid-cols-1 items-start gap-4 lg:grid-cols-4 lg:gap-5">
          {columns.map((column, index) => (
            <div
              key={index}
              className={`flex flex-col gap-4 lg:gap-5 ${column.offset}`}
            >
              {column.items.map((item) => (
                <GalleryCard key={item.title} {...item} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}