import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Footprints,
  Moon,
  Music,
  Sparkles,
  Star,
  Sunrise,
  Users,
  UtensilsCrossed,
  Feather,
  MapPin,
} from "lucide-react";
import type { CSSProperties } from "react";

const WHATSAPP = "https://api.whatsapp.com/send?phone=212655699126&text=";
const RAMADAN_MSG = encodeURIComponent("Salam, I would like to know more about Ramadan at Daba Village.");
const SAINTS_MSG = encodeURIComponent("Salam, I would like to know more about the Seven Saints of Marrakech day trip.");

// Ramadan 1448 is expected to begin around 8 February 2027, depending on the moon sighting.
const RAMADAN_LABEL = "Ramadan 2027";
const RAMADAN_DATES = "From around 8 February to 9 March 2027, subject to the moon sighting";

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.7 },
};

// Faint star field drawn with CSS, so no extra image is loaded.
const starField: CSSProperties = {
  backgroundImage: [
    "radial-gradient(1px 1px at 12% 18%, rgba(255,255,255,.55) 50%, transparent 51%)",
    "radial-gradient(1px 1px at 28% 62%, rgba(255,255,255,.35) 50%, transparent 51%)",
    "radial-gradient(1.5px 1.5px at 47% 24%, rgba(255,236,200,.6) 50%, transparent 51%)",
    "radial-gradient(1px 1px at 66% 78%, rgba(255,255,255,.4) 50%, transparent 51%)",
    "radial-gradient(1px 1px at 83% 34%, rgba(255,255,255,.5) 50%, transparent 51%)",
    "radial-gradient(1.5px 1.5px at 91% 70%, rgba(255,236,200,.45) 50%, transparent 51%)",
    "radial-gradient(1px 1px at 6% 86%, rgba(255,255,255,.35) 50%, transparent 51%)",
    "radial-gradient(1px 1px at 56% 48%, rgba(255,255,255,.3) 50%, transparent 51%)",
  ].join(","),
  backgroundSize: "420px 420px",
};

function Crescent({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <defs>
        <mask id="crescent-cut">
          <rect width="120" height="120" fill="white" />
          <circle cx="78" cy="48" r="44" fill="black" />
        </mask>
      </defs>
      <circle cx="58" cy="60" r="50" fill="currentColor" mask="url(#crescent-cut)" />
    </svg>
  );
}

const HIGHLIGHTS = [
  { icon: UtensilsCrossed, label: "Iftar every evening, included" },
  { icon: Moon, label: "Taraweeh and qiyam in our zawiya" },
  { icon: BookOpen, label: "Quran hifz for adults and children" },
  { icon: Feather, label: "Talks with Baraka Blue" },
];

const DAY = [
  {
    time: "Dawn",
    icon: Sunrise,
    title: "Fajr and morning dhikr",
    text: "Pray Fajr together, then stay for dhikr as the light comes up over the gardens and the Atlas on the horizon.",
  },
  {
    time: "Morning",
    icon: BookOpen,
    title: "Quran hifz",
    text: "Memorisation circles for adults, and a programme of their own for children. Everyone goes at their own pace.",
  },
  {
    time: "Late morning",
    icon: Footprints,
    title: "Walks and village visits",
    text: "Nature walks through the orchards and out to the villages nearby, where Ramadan is lived simply and generously.",
  },
  {
    time: "After Dhuhr",
    icon: Users,
    title: "Tadhakkur",
    text: "A circle of reminder after the midday prayer: a verse, a hadith or a story, and time to reflect on it together.",
  },
  {
    time: "Afternoon",
    icon: Sparkles,
    title: "Contemplating creation",
    text: "Sit with the horses, walk among the animals of the farm, watch the light change. Tafakkur is part of the day, not a break from it.",
  },
  {
    time: "Before Maghrib",
    icon: Music,
    title: "Amdah and du'a",
    text: "As the fast draws to a close we gather for amdah, songs in praise of the Prophet ﷺ, and du'a in the last moments before iftar.",
  },
  {
    time: "Maghrib",
    icon: UtensilsCrossed,
    title: "Iftar together",
    text: "Break the fast as one table, with a Moroccan iftar from our kitchen. Iftar is included every evening.",
  },
  {
    time: "Night",
    icon: Star,
    title: "Taraweeh and qiyam",
    text: "Isha and taraweeh in the zawiya, and qiyam al-layl, especially in the last ten nights.",
  },
];

const PILLARS = [
  {
    img: "/images/zaouia-hall-gathering.jpg",
    alt: "Guests gathering on carpets in the zawiya at Daba Village",
    eyebrow: "Khalwa",
    title: "Seclusion in the zawiya",
    text: "For those who want to go further, time in khalwa in our zawiya and masjid: dhikr, Quran and prayer, away from the noise.",
  },
  {
    img: "/images/quran-morning-light.jpg",
    alt: "A Quran on a carved wooden stand in the morning light",
    eyebrow: "Hifz",
    title: "Quran for every age",
    text: "Adults and children each have their own hifz circles, so families can come together and each person still moves forward.",
  },
  {
    img: "/images/zaouia-reflection-journaling.jpg",
    alt: "Guests listening and writing during a talk in the zawiya",
    eyebrow: "Lectures",
    title: "Evenings with Baraka Blue",
    text: "Talks and reflections with the poet Baraka Blue, woven through the month.",
  },
  {
    img: "/images/horse 2.webp",
    alt: "Two horses running in the arena at Daba Village with the Atlas behind",
    eyebrow: "Tafakkur",
    title: "The signs in creation",
    text: "Horses in the arena, birds in the olive trees, the night sky over the farm. Time to notice what we usually rush past.",
  },
];

export function RamadanProgram() {
  return (
    <section id="ramadan" aria-labelledby="ramadan-title" className="relative overflow-hidden bg-[#0f1a24] text-white">
      <div className="absolute inset-0 opacity-70" style={starField} aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-24 right-[-6rem] md:right-[-2rem] w-[22rem] md:w-[30rem] text-[#e9c98a]/15"
        aria-hidden="true"
      >
        <Crescent className="w-full h-auto" />
      </div>

      {/* Intro */}
      <div className="relative container mx-auto px-4 pt-24 md:pt-32 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          <motion.div {...reveal} className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 border border-[#e9c98a]/40 text-[#e9c98a] px-3 py-1.5 text-[11px] tracking-[0.25em] uppercase">
              <Crescent className="w-3.5 h-3.5" /> {RAMADAN_LABEL} &middot; Now booking
            </span>
            <h2 id="ramadan-title" className="font-serif text-5xl md:text-6xl lg:text-7xl leading-[1.05] mt-6">
              Ramadan at <br />
              <span className="italic text-[#e9c98a]">Daba Village</span>
            </h2>
            <p className="mt-6 text-lg md:text-xl text-white/85 font-light leading-relaxed">
              A month to slow down, fast well and come back to the Quran, on a farm with its own zawiya and the Atlas on the horizon.
            </p>
            <p className="mt-5 text-white/70 font-light leading-relaxed">
              The days follow the rhythm of the prayers: Quran in the morning light, walks out to the villages, a circle of reminder after Dhuhr,
              amdah and du'a as the sun goes down, iftar at one table, then taraweeh in the zawiya. Come for a few nights, for the last ten, or for the whole month.
            </p>
            <p className="mt-4 text-xs tracking-wide text-white/50">{RAMADAN_DATES}.</p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <a
                href={WHATSAPP + RAMADAN_MSG}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#e9c98a] text-[#0f1a24] px-8 py-4 text-xs tracking-[0.2em] uppercase font-medium hover:bg-[#f3d9a4] transition-colors"
              >
                Reserve your Ramadan stay <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#ramadan-day"
                className="inline-flex items-center justify-center gap-2 border border-white/40 px-8 py-4 text-xs tracking-[0.2em] uppercase hover:bg-white hover:text-[#0f1a24] transition-colors"
              >
                See a day in Ramadan
              </a>
            </div>
          </motion.div>

          <motion.div {...reveal} transition={{ duration: 0.8, delay: 0.15 }} className="lg:col-span-6 relative">
            <figure className="relative">
              <div className="aspect-[4/3] overflow-hidden border border-white/10">
                <img
                  src="/images/community_suhbah.jpg"
                  alt="Guests sharing a long dinner table under string lights in the garden"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="mt-3 text-xs text-white/55 font-light text-right">Iftar at one long table in the garden</figcaption>
            </figure>
            <figure className="hidden md:block absolute -bottom-14 -left-8 w-[32%] border-[6px] border-[#0f1a24] shadow-2xl">
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src="/images/zaouia-nasheed-musicians.jpg"
                  alt="Musicians singing and playing the violin in the zawiya"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </figure>
          </motion.div>
        </div>

        <motion.ul {...reveal} className="mt-24 grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10">
          {HIGHLIGHTS.map(({ icon: Icon, label }) => (
            <li key={label} className="bg-[#0f1a24] p-5 md:p-6 flex items-start gap-3">
              <Icon className="w-5 h-5 text-[#e9c98a] shrink-0 mt-0.5" />
              <span className="text-sm md:text-[15px] text-white/85 font-light leading-snug">{label}</span>
            </li>
          ))}
        </motion.ul>
      </div>

      {/* A day in Ramadan */}
      <div id="ramadan-day" className="relative border-t border-white/10 bg-[#0c151e]">
        <div className="container mx-auto px-4 py-20 md:py-28">
          <motion.div {...reveal} className="max-w-2xl mb-14">
            <span className="text-[#e9c98a] text-xs tracking-[0.25em] uppercase">The rhythm of the day</span>
            <h3 className="font-serif text-4xl md:text-5xl mt-4">A day in Ramadan</h3>
            <p className="mt-4 text-white/65 font-light leading-relaxed">
              Nothing is compulsory. Join what feeds you, rest when you need to, and let the prayer times set the pace.
            </p>
          </motion.div>

          <ol className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            {DAY.map((s, i) => (
              <motion.li
                key={s.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
                className="relative pl-6 border-l border-[#e9c98a]/25"
              >
                <span className="absolute -left-[5px] top-1 w-[9px] h-[9px] rounded-full bg-[#e9c98a]" aria-hidden="true" />
                <p className="text-[11px] tracking-[0.25em] uppercase text-[#e9c98a]">{s.time}</p>
                <div className="mt-3 flex items-center gap-2.5">
                  <s.icon className="w-4 h-4 text-white/60" />
                  <h4 className="font-serif text-2xl">{s.title}</h4>
                </div>
                <p className="mt-2 text-sm text-white/65 font-light leading-relaxed">{s.text}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>

      {/* Pillars */}
      <div className="relative bg-[#FAF7F2] text-foreground">
        <div className="container mx-auto px-4 py-20 md:py-28">
          <motion.div {...reveal} className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-primary text-xs tracking-[0.25em] uppercase">Through the month</span>
            <h3 className="font-serif text-4xl md:text-5xl mt-4">Room to go deeper</h3>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PILLARS.map((p, i) => (
              <motion.article
                key={p.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group bg-background border border-border/80 flex flex-col"
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.alt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-6 flex-1">
                  <p className="text-[11px] tracking-[0.25em] uppercase text-primary">{p.eyebrow}</p>
                  <h4 className="font-serif text-2xl mt-2">{p.title}</h4>
                  <p className="mt-2 text-sm text-muted-foreground font-light leading-relaxed">{p.text}</p>
                </div>
              </motion.article>
            ))}
          </div>

          <motion.div
            {...reveal}
            className="mt-16 border border-border bg-background p-8 md:p-10 flex flex-col lg:flex-row lg:items-center gap-8 justify-between"
          >
            <div className="max-w-2xl">
              <h4 className="font-serif text-3xl">Families, sisters' groups and solo guests welcome</h4>
              <p className="mt-3 text-muted-foreground font-light leading-relaxed">
                Stay for a few nights, for the last ten nights, or for the whole month. Iftar is included every evening.
                Tell us your dates and who is coming, and we will send you the options.
              </p>
            </div>
            <a
              href={WHATSAPP + RAMADAN_MSG}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 text-xs tracking-[0.2em] uppercase hover:bg-primary/90 transition-colors"
            >
              Ask about Ramadan dates <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const SAINTS = [
  { name: "Sidi Youssef ben Ali", note: "Remembered for his patience and gratitude through long illness." },
  { name: "Qadi Iyad", note: "Judge and scholar, author of al-Shifa on the life of the Prophet ﷺ." },
  { name: "Sidi Bel Abbes as-Sabti", note: "Patron of Marrakech, known for his generosity to the poor." },
  { name: "Imam al-Jazuli", note: "Author of Dala'il al-Khayrat, the book of blessings on the Prophet ﷺ." },
  { name: "Sidi Abdelaziz at-Tabba", note: "Student of al-Jazuli and teacher of the path after him." },
  { name: "Sidi Abdallah al-Ghazwani", note: "Known in Marrakech as Moul el-Ksour." },
  { name: "Imam as-Suhayli", note: "Andalusian scholar, remembered for his poem of supplication." },
];

export function SevenSaintsExcursion() {
  return (
    <section id="excursions" aria-labelledby="saints-title" className="py-24 md:py-32 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14">
          <motion.div {...reveal} className="lg:col-span-5 lg:sticky lg:top-28 self-start">
            <span className="inline-flex items-center gap-2 text-primary text-xs tracking-[0.25em] uppercase">
              <MapPin className="w-4 h-4" /> Excursion &middot; Day trip
            </span>
            <h2 id="saints-title" className="font-serif text-4xl md:text-6xl mt-5 leading-[1.05]">
              The Seven Saints of <span className="italic text-teal">Marrakech</span>
            </h2>
            <p className="mt-6 text-lg text-muted-foreground font-light leading-relaxed">
              Marrakech is the city of the Sab'atu Rijal, the Seven Men. For centuries visitors have made the ziyara to their resting places
              across the old city, one after another.
            </p>
            <p className="mt-4 text-muted-foreground font-light leading-relaxed">
              We take you there by horse and carriage, a slow way through the medina that leaves room for conversation and du'a between
              each stop. A day out of the retreat, and back to Daba Village by evening.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 text-[11px] tracking-[0.2em] uppercase">
              <span className="border border-border px-3 py-2">Horse and carriage</span>
              <span className="border border-border px-3 py-2">Full day</span>
              <span className="border border-border px-3 py-2">From Daba Village</span>
            </div>
            <a
              href={WHATSAPP + SAINTS_MSG}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 text-xs tracking-[0.2em] uppercase hover:bg-primary/90 transition-colors"
            >
              Add it to your stay <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>

          <motion.ol {...reveal} className="lg:col-span-7 relative">
            <span className="absolute left-[19px] top-3 bottom-3 border-l border-dashed border-primary/40" aria-hidden="true" />
            {SAINTS.map((s, i) => (
              <li key={s.name} className="relative flex gap-6 pb-9 last:pb-0">
                <span className="relative z-10 w-10 h-10 shrink-0 rounded-full bg-background border border-primary/60 text-primary font-serif text-lg flex items-center justify-center">
                  {i + 1}
                </span>
                <div className="pt-1.5">
                  <h3 className="font-serif text-2xl">{s.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground font-light leading-relaxed">{s.note}</p>
                </div>
              </li>
            ))}
          </motion.ol>
        </div>
      </div>
    </section>
  );
}
