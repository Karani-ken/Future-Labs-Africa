import CourseCard from "../Layouts/CourseCard"
import courses from "../data/courses.json";

export default function OurPrograms() {
    return (
        <section className="bg-navy p-6">
            <h2 id="programs-heading" className="text-3xl font-bold sm:text-4xl text-center mb-4 text-green">
                Our Programs
            </h2>

            <h3 className="text-center text-xl pb-3">Cutting-edge curriculum for <span className="text-green"> modern tech</span></h3>
            <p className="text-sm text-center">Industry-aligned programs designed to produce job-ready professionals in the most in-demand fields of technology.</p>

            <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {courses.map((course) => (
                    <CourseCard key={course.number} {...course} />
                ))}
            </div>

        </section>
    )
}