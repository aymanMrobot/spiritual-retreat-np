import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const WHATSAPP = "https://api.whatsapp.com/send?phone=212655699126&text=";

const OFFERS = [
  {
    title: "Riding classes",
    text: "Lessons in the arena with one of our instructors, from your first time in the saddle to working on your seat and control.",
  },
  {
    title: "A balade on horseback",
    text: "A guided ride out through the olive groves and farmland, with the Atlas mountains ahead. Best early in the morning or late in the afternoon.",
  },
  {
    title: "Train with our horses",
    text: "Groundwork, grooming and care in the stables. A quiet way to get to know a horse before you ride, and a favourite with children.",
  },
];

export function EquestrianCentre() {
  return (
    <section id="equestrian" className="py-24 md:py-32 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 w-full flex flex-col gap-6"
          >
            <figure>
              <div className="aspect-[3/2] overflow-hidden">
                <img
                  src="/images/equestrian-stables-white-horse.jpg"
                  alt="A white horse in a halter standing in the shaded walkway of the Daba Village stables"
                  loading="lazy"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <figcaption className="mt-2 text-xs text-[#8B5A2B]/80 font-light">
                Our stables, a short walk from the rooms
              </figcaption>
            </figure>
            <div className="grid grid-cols-2 gap-6">
              <figure>
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src="/images/equestrian-rider-lane.jpg"
                    alt="A rider leading a white horse along the lane by the stables at golden hour"
                    loading="lazy"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <figcaption className="mt-2 text-xs text-[#8B5A2B]/80 font-light">
                  Heading out for an evening balade
                </figcaption>
              </figure>
              <figure>
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src="/images/equestrian-grooming.jpg"
                    alt="Guests washing and grooming a white horse beside the stables"
                    loading="lazy"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <figcaption className="mt-2 text-xs text-[#8B5A2B]/80 font-light">
                  Grooming and care before the ride
                </figcaption>
              </figure>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:w-1/2 flex flex-col gap-6"
          >
            <span className="text-[#8B5A2B] font-sans text-xs tracking-[0.2em] uppercase">Equestrian Centre</span>
            <h2 className="font-serif text-4xl md:text-5xl text-[#556B2F]">Ride and train with our horses</h2>
            <p className="text-[#8B5A2B]/80 leading-relaxed font-light text-lg">
              Daba Village has its own stables and riding arena on the property. Book a class or a balade with one of
              our instructors, whether you have never sat on a horse or you ride every week. Each horse is matched to
              its rider, and children are very welcome.
            </p>
            <div className="flex flex-col gap-5 mt-2">
              {OFFERS.map((o) => (
                <div key={o.title} className="border-l-2 border-[#556B2F]/40 pl-5">
                  <h3 className="font-serif text-2xl text-[#556B2F] mb-1">{o.title}</h3>
                  <p className="text-[#8B5A2B]/80 font-light leading-relaxed">{o.text}</p>
                </div>
              ))}
            </div>
            <div>
              <a
                href={WHATSAPP + encodeURIComponent("Salam, I would like to book a riding class or a balade at Daba Village.")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 bg-[#556B2F] text-white px-8 py-4 text-xs tracking-[0.2em] uppercase font-medium hover:bg-[#46592a] transition-colors"
              >
                Book a class or a ride <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
