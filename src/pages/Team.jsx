import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";
import PageTransition from "../components/PageTransition";
import ScrollReveal from "../components/ScrollReveal";

const team = [
  {
    name: "Dr. Anna Müller",
    role: "Zahnärztin & Praxisinhaberin",
    image:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=1200&auto=format&fit=crop",
    text:
      "Mit langjähriger Erfahrung in ästhetischer Zahnheilkunde begleitet sie ihre Patientinnen und Patienten mit höchster Präzision und persönlicher Betreuung.",
  },
  {
    name: "Dr. Michael Weber",
    role: "Implantologe",
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=1200&auto=format&fit=crop",
    text:
      "Spezialisiert auf moderne Implantologie und komplexe chirurgische Eingriffe mit digitalen Planungsverfahren.",
  },
  {
    name: "Sarah Schneider",
    role: "Praxismanagement",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1200&auto=format&fit=crop",
    text:
      "Ihre erste Ansprechpartnerin für Terminplanung, Organisation und einen reibungslosen Ablauf Ihres Besuchs.",
  },
];

function Team() {
    const { language } = useLanguage();
    const t = translations[language];
  return (
    <PageTransition>
    <main className="pt-28">

      <section className="mx-auto max-w-7xl px-6 py-16">
        <p className="text-sm uppercase tracking-[0.3em] text-[#b08a45]">
          {t.team.label}
        </p>

    <h1 className="mt-4 font-serif text-5xl md:text-7xl leading-[0.95] text-[#2a2118]">
          {t.team.title}
        </h1>

        <p className="mt-6 max-w-3xl text-lg leading-8 text-[#5a5a5a]">
          {t.team.description}
        </p>
        
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="space-y-16">

        {team.map((person, index) => {
        const translated = t.team.people[index];

        return (
            <ScrollReveal key={translated.name} delay={index * 0.08}>
            <div
            key={translated.name}
            className={`grid items-center gap-10 md:grid-cols-2 ${
                index % 2 === 1 ? "md:[&>div:first-child]:order-2" : ""
            }`}
            >
            <div className="overflow-hidden rounded-3xl shadow-lg">
                <img
                src={person.image}
                alt={translated.name}
                className="h-[350px] md:h-[550px] w-full object-cover transition duration-700 hover:scale-105"
                />
            </div>

            <div>
                <p className="uppercase tracking-[0.2em] text-[#b08a45]">
                {translated.role}
                </p>

                <h2 className="mt-3 font-serif text-5xl text-[#2a2118]">
                {translated.name}
                </h2>

                <p className="mt-6 text-lg leading-8 text-[#4a4a4a]">
                {translated.text}
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl bg-[#f8f3eb] p-4">
                    <div className="text-xs uppercase tracking-wider text-[#b08a45]">
                    {t.team.stats.experience}
                    </div>
                    <div className="mt-2 font-medium">
                    {t.team.stats.experienceValue}
                    </div>
                </div>

                <div className="rounded-2xl bg-[#f8f3eb] p-4">
                    <div className="text-xs uppercase tracking-wider text-[#b08a45]">
                    {t.team.stats.focus}
                    </div>
                    <div className="mt-2 font-medium">
                    {t.team.stats.focusValue}
                    </div>
                </div>

                <div className="rounded-2xl bg-[#f8f3eb] p-4">
                    <div className="text-xs uppercase tracking-wider text-[#b08a45]">
                    {t.team.stats.languages}
                    </div>
                    <div className="mt-2 font-medium">
                    {t.team.stats.languagesValue}
                    </div>
                </div>
                </div>

                <div className="mt-8 h-[1px] w-24 bg-[#b08a45]" />
            </div>
            </div>
            </ScrollReveal>
        );
        })}
        </div>
      </section>

    </main>
  </PageTransition>
  );
}

export default Team;