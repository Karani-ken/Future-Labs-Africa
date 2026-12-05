
import image1 from "@/public/assets/customer-service-class.jpg"
import image2 from "@/public/assets/Hildah.jpg"
import image3 from "@/public/assets/Software-class.jpg"
import image4 from "@/public/assets/wambu.jpg"

export default function AboutSection() {
  return (
    <section aria-labelledby="about-heading" className="overflow-hidden bg-white py-16 text-navy sm:py-24">
       <h2 id="about-heading" className="text-3xl font-bold sm:text-4xl text-center mb-12 text-navy">
        About us 
       </h2>
      
      <div className="container mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
        <div className="relative mx-auto h-[450px] w-full max-w-[620px] sm:h-[560px]">
          <div className="absolute right-0 top-[17%] h-[70%] w-[54%] overflow-hidden rounded-[42%_58%_56%_44%/38%_42%_58%_62%] border-8 border-white shadow-2xl">
            <img
              src={image3.src}
              alt="Future Labs learners working together on technology"
              className="h-full w-full object-cover object-[65%_45%]"
            />
          </div>
          <div className="absolute left-[38%] top-0 aspect-square w-[34%] rotate-45 overflow-hidden rounded-[24%] border-8 border-white shadow-xl">
            <img
              src={image1.src}
              alt=""
              className="h-full w-full scale-[1.42] -rotate-45 object-cover object-[75%_15%]"
            />
          </div>
          <div className="absolute left-0 top-[39%] aspect-square w-[34%] rotate-45 overflow-hidden rounded-[24%] border-8 border-white shadow-xl">
            <img
              src={image2.src}
              alt=""
              className="h-full w-full scale-[1.42] -rotate-45 object-cover object-[10%_55%]"
            />
          </div>
          <div className="absolute bottom-0 left-[38%] aspect-square w-[34%] rotate-45 overflow-hidden rounded-[24%] border-8 border-white shadow-xl">
            <img
              src={image4.src}
              alt=""
              className="h-full w-full scale-[1.42] -rotate-45 object-cover object-[45%_90%]"
            />
          </div>
        </div>

        <div className="max-w-xl">
          <div className="mb-12">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-green">Who we are</p>
            <p className="mt-6 text-lg leading-8 text-slate">
              Future Labs Africa is a leading technology education and innovation hub dedicated to
              equipping African talent with the skills, knowledge, and experience needed to thrive in
              the digital economy. We provide hands-on learning, industry-driven programs, and real-world
              experience to prepare our learners for successful careers in technology.
            </p>
          </div>
          <div className="mb-12">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-green">Our Mission</p>

            <p className="mt-6 text-lg leading-8 text-slate">
              To train and launch the next generation of skilled, future-ready African
              professionals through hands-on learning, industry-driven programs, and real-world
              experience.
            </p>
          </div>
          <div className="mb-12">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-green">Our vision</p>

            <p className="mt-6 text-lg leading-8 text-slate">
              To become Africa&apos;s leading technology education and innovation hub, driving
              global competitiveness, digital inclusion, and sustainable growth through
              empowered tech talent.
            </p>
          </div>


        </div>
        <div className="max-w-xl">

        </div>

      </div>
    </section>
  );
}
