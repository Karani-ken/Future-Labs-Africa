import Image from "next/image";

export default function CourseCard({
  number,
  title,
  description,
  topics,
  href,
}) {
  return (
    <article className="w-full overflow-hidden rounded-3xl bg-white shadow-xl shadow-black/10 ring-1 ring-navy/10">
      {/* Illustration area */}
      <div className="relative h-56 overflow-hidden bg-gradient-to-br from-green/30 via-green/10 to-navy/10">
        <Image src="/background.png" alt="" fill className="object-cover" />
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-10 w-20 rounded-tr-3xl bg-white"
        >
          <span className="absolute -right-5 bottom-0 h-5 w-5 bg-[radial-gradient(circle_at_100%_0,transparent_19px,white_20px)]" />
        </div>
      </div>

      {/* Content */}
      <div className="px-5 pb-5 pt-4">
        <p className="text-sm font-bold tracking-widest text-green-700">{number}</p>
        <h3 className="mt-1 text-xl font-bold text-navy">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-gray-600">
          {description}
        </p>

        <ul className="mt-4 space-y-2">
          {topics.map((topic) => (
            <li key={topic} className="flex items-start gap-2 text-sm text-gray-700">
              <span aria-hidden="true" className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-green" />
              <span>{topic}</span>
            </li>
          ))}
        </ul>

        <a
          href={href}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-green px-5 py-3 text-base font-semibold text-navy shadow-lg shadow-green/30 transition-colors hover:bg-leaf"
        >
          Enroll Now
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4 fill-none stroke-current stroke-2"
          >
            <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
          </svg>
        </a>
      </div>
    </article>
  );
}