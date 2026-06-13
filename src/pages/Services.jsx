import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";
import PageTransition from "../components/PageTransition";
import ScrollReveal from "../components/ScrollReveal";

const services = [
  {
    title: "Ästhetik",
    items: ["Veneers", "Bleaching", "Smile Design"],
    text: "Für ein natürlich schönes Lächeln entwickeln wir individuelle ästhetische Behandlungskonzepte.",
    image:
      "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Implantologie",
    items: ["Implantate", "Knochenaufbau", "Navigierte Chirurgie"],
    text: "Moderne Implantologie ermöglicht festen Zahnersatz mit hoher Präzision und langfristiger Stabilität.",
    image:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Zahnerhaltung",
    items: ["Endodontie", "Füllungen"],
    text: "Unser Ziel ist es, Ihre natürlichen Zähne so lange wie möglich gesund und funktional zu erhalten.",
    image:
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Prothetik",
    items: ["Kronen", "Brücken", "Zahnersatz"],
    text: "Hochwertiger Zahnersatz verbindet Funktion, Ästhetik und Komfort in einem stimmigen Gesamtkonzept.",
    image:
      "https://images.unsplash.com/photo-1593022356769-11f762e25ed9?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Prophylaxe",
    items: ["Professionelle Zahnreinigung", "Vorsorge", "Beratung"],
    text: "Regelmäßige Prophylaxe hilft, Zähne und Zahnfleisch langfristig gesund zu halten.",
    image:
      "https://images.unsplash.com/photo-1588776813677-77aaf5595b83?q=80&w=1200&auto=format&fit=crop",
  },
];

function Services() {
    const { language } = useLanguage();
    const t = translations[language];
  return (
    <PageTransition>
    <main className="pt-28">
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.3em] text-[#b08a45]">
            {t.services.label}
          </p>

          <h1 className="mt-4 font-serif text-5xl leading-tight text-[#2a2118] md:text-7xl">
            {t.services.title}
          </h1>

          <p className="mt-6 text-lg leading-8 text-[#5a5a5a]">
            {t.services.description}
          </p>
        </div>
      </section>


      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="space-y-8">
        {services.map((service, index) => {
        const translated = t.services.items[index];

        return (
            <ScrollReveal key={translated.title}>
            <article
            key={translated.title}
            className={`overflow-hidden rounded-3xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl md:grid md:grid-cols-2 ${
                index % 2 === 1 ? "md:[&>div:first-child]:order-2" : ""
            }`}
            >
            <div
                className="min-h-[320px] bg-cover bg-center"
                style={{ backgroundImage: `url(${service.image})` }}
            />

            <div className="flex flex-col justify-center p-8 md:p-12">
                <h2 className="font-serif text-4xl text-[#b08a45]">
                {translated.title}
                </h2>

                <p className="mt-5 text-lg leading-8 text-[#4a4a4a]">
                {translated.text}
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                {translated.items.map((item) => (
                    <span
                    key={item}
                    className="rounded-full bg-[#f3eadc] px-4 py-2 text-sm text-[#7a5d2a]"
                    >
                    {item}
                    </span>
                ))}
                </div>

                <a
                href="https://example.com"
                target="_blank"
                className="mt-8 inline-flex w-fit rounded-lg bg-[#b08a45] px-6 py-3 text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#9a7638] hover:shadow-lg"
                >
                {t.buttons.book}
                </a>
            </div>
            </article>
            </ScrollReveal>
        );
        })}
        </div>
      </section>
    </main>
    </PageTransition>
  );
}

export default Services;