"use client";

import { useState } from "react";

export const INTERESTS = [
    { value: "hire", label: "Hiring Graduates" },
    { value: "partner", label: "Partnership Opportunities" },
    { value: "enroll-llm", label: "Enrolling in LLM Engineering" },
    { value: "enroll-agentic", label: "Enrolling in Agentic AI" },
    { value: "enroll-fullstack", label: "Enrolling in Full-Stack Development" },
    { value: "enroll-fullstack-csharp", label: "Enrolling in Full-Stack C#" },
    { value: "enroll-data", label: "Enrolling in Data Analytics" },
    { value: "enroll-devops", label: "Enrolling in DevOps & Cloud" },
    { value: "enroll-qa", label: "Enrolling in QA & QE" },
    { value: "other", label: "Other Inquiry" },
];

const labelClass = "mb-1.5 block text-sm font-medium text-gray-700";
const fieldClass =
    "w-full rounded-lg border border-transparent bg-gray-100 px-3.5 py-2.5 text-sm text-navy placeholder:text-gray-400 transition focus:border-leaf focus:bg-white focus:outline-none focus:ring-2 focus:ring-leaf/30";

export default function ContactSection() {
    const [status, setStatus] = useState("idle"); // idle | sending | success | error

    async function handleSubmit(event) {
        event.preventDefault();
        const form = event.currentTarget;
        const data = Object.fromEntries(new FormData(form));

        setStatus("sending");
        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });
            if (!res.ok) throw new Error("Request failed");
            setStatus("success");
            form.reset();
        } catch {
            setStatus("error");
        }
    }

    return (
        <section id="contact" className="bg-[#f3f5f9] py-20">
            <div className="container grid max-w-7xl items-center bg-navy gap-12 lg:grid-cols-2 lg:gap-16">
                {/* Left: intro and contact details */}
                <div className="px-6 sm:px-8 lg:px-12">
                    <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-green">
                        Get Started
                    </p>
                    <h2 className="text-4xl font-light leading-tight tracking-tight text-white sm:text-5xl">
                        <span className="font-bold">Partner with us</span> or enroll today
                    </h2>
                    <p className="mt-6 max-w-md text-base leading-7 text-gray-300">
                        Whether you&apos;re looking to hire exceptional talent or join our
                        next training cohort, we&apos;re here to help. Fill out the form and
                        we&apos;ll get in touch.
                    </p>

                    <ul className="mt-10 space-y-6">
                        <li className="flex items-center gap-4">
                            <span className="grid h-11 w-11 place-items-center rounded-full bg-leaf text-navy">
                                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-2">
                                    <rect x="3" y="5" width="18" height="14" rx="2" />
                                    <path d="m3 7 9 6 9-6" />
                                </svg>
                            </span>
                            <div>
                                <p className="text-sm text-green">E-mail</p>
                                <a href="mailto:info@example.com" className="text-lg font-medium text-white hover:text-green">
                                    info@futurelab-africa.com
                                </a>
                            </div>
                        </li>
                        <li className="flex items-center gap-4">
                            <span className="grid h-11 w-11 place-items-center rounded-full bg-leaf text-navy">
                                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-2">
                                    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
                                </svg>
                            </span>
                            <div>
                                <p className="text-sm text-green">Phone number</p>
                                <a href="tel:+254713182853" className="text-lg font-medium text-white hover:text-green">
                                    +254 713 182853
                                </a>
                            </div>
                        </li>
                    </ul>
                </div>

                {/* Right: form card */}
                <form
                    onSubmit={handleSubmit}
                    className="rounded-l-4xl bg-white  shadow-2xl shadow-black/10 sm:p-8"
                >
                    <div className="grid gap-5 sm:grid-cols-2 p-3">
                        <div>
                            <label htmlFor="firstName" className={labelClass}>
                                First Name <span className="text-red-500">*</span>
                            </label>
                            <input id="firstName" name="firstName" type="text" required placeholder="Jane" className={fieldClass} />
                        </div>
                        <div>
                            <label htmlFor="lastName" className={labelClass}>
                                Last Name <span className="text-red-500">*</span>
                            </label>
                            <input id="lastName" name="lastName" type="text" required placeholder="Smith" className={fieldClass} />
                        </div>
                        <div>
                            <label htmlFor="email" className={labelClass}>
                                Email Address <span className="text-red-500">*</span>
                            </label>
                            <input id="email" name="email" type="email" required placeholder="jane@example.com" className={fieldClass} />
                        </div>
                        <div>
                            <label htmlFor="phone" className={labelClass}>
                                Phone Number <span className="text-red-500">*</span>
                            </label>
                            <input id="phone" name="phone" type="tel" required placeholder="+254 700 000 000" className={fieldClass} />
                        </div>
                    </div>

                    <div className="mt-5">
                        <label htmlFor="organization" className={labelClass}>
                            Organization / Company
                        </label>
                        <input id="organization" name="organization" type="text" placeholder="Your organization" className={fieldClass} />
                    </div>

                    <div className="mt-5">
                        <label htmlFor="interest" className={labelClass}>
                            I&apos;m Interested In
                        </label>
                        <div className="relative">
                            <select
                                id="interest"
                                name="interest"
                                defaultValue=""
                                className={`${fieldClass} appearance-none pr-10`}
                            >
                                <option value="" disabled>
                                    Select...
                                </option>
                                {INTERESTS.map((item) => (
                                    <option key={item.value} value={item.value}>
                                        {item.label}
                                    </option>
                                ))}
                            </select>
                            <svg
                                viewBox="0 0 24 24"
                                className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 fill-none stroke-gray-500 stroke-2"
                            >
                                <path d="m6 9 6 6 6-6" />
                            </svg>
                        </div>
                    </div>

                    <div className="mt-5">
                        <label htmlFor="message" className={labelClass}>
                            Message
                        </label>
                        <textarea
                            id="message"
                            name="message"
                            rows={4}
                            placeholder="Tell us how we can help"
                            className={`${fieldClass} resize-y`}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={status === "sending"}
                        className="mt-7 inline-flex items-center gap-4 rounded-full bg-leaf py-1.5 pl-1.5 pr-7 font-semibold text-navy transition-colors hover:bg-green disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        <span className="grid h-10 w-10 place-items-center rounded-full bg-white">
                            <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-navy stroke-2">
                                <path d="M5 12h14m-6-6 6 6-6 6" />
                            </svg>
                        </span>
                        {status === "sending" ? "Sending..." : "Send Message"}
                    </button>

                    <p role="status" aria-live="polite" className="mt-4 min-h-6 text-sm">
                        {status === "success" && (
                            <span className="text-green">Thank you! We&apos;ll be in touch shortly.</span>
                        )}
                        {status === "error" && (
                            <span className="text-red-600">Something went wrong. Please try again.</span>
                        )}
                    </p>
                </form>
            </div>
        </section>
    );
}