import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";
import PageTransition from "../components/PageTransition";
import ScrollReveal from "../components/ScrollReveal";

function Home() {
    const { language } = useLanguage();
    const t = translations[language];
  return (
    <PageTransition>
    <main className="pt-28">
      <section className="mx-auto grid max-w-7xl overflow-hidden rounded-3xl bg-white shadow-xl md:grid-cols-2">
        <div className="flex flex-col justify-center px-8 py-16 md:px-16">
          <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl leading-tight text-[#b08a45]">
            {t.hero.title}
          </h1>

          <p className="mt-6 max-w-md text-lg leading-8 text-[#333]">
            {t.hero.text}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a className="rounded-lg bg-[#b08a45] px-6 py-3 text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#9a7638] hover:shadow-lg">
              {t.buttons.book}
            </a>
            <a className="rounded-lg border border-[#b08a45] px-6 py-3 text-[#b08a45] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#b08a45] hover:text-white hover:shadow-md">
              {t.buttons.call}
            </a>
            <a className="rounded-lg border border-[#b08a45] px-6 py-3 text-[#b08a45] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#b08a45] hover:text-white hover:shadow-md">
              {t.buttons.email}
            </a>
          </div>
        </div>

        <div
            className="min-h-[520px] bg-cover bg-center"
            style={{
                backgroundImage: "url('/litdent_team.jpg')",
            }}
        />
      </section>
      <ScrollReveal>
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 md:grid-cols-[1fr_1.2fr] md:items-center">
            <div>
            <p className="text-sm uppercase tracking-[0.3em] text-[#b08a45]">
                {t.home.welcome}
            </p>

            <h2 className="mt-4 font-serif text-3xl md:text-5xl leading-tight text-[#2a2118] md:text-5xl">
                {t.home.welcomeTitle}
            </h2>
            </div>

            <p className="text-lg leading-8 text-[#4a4a4a]">
            {t.home.welcomeText}
            </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {t.home.advantages.map((item) => (
            <div
                key={item}
                className="rounded-2xl bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#f3eadc] text-xl text-[#b08a45]">
                ✦
                </div>

                <h3 className="text-lg font-medium text-[#2a2118]">
                {item}
                </h3>
            </div>
            ))}
        </div>
        </section>
        </ScrollReveal>
        <ScrollReveal>
        <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="overflow-hidden rounded-3xl bg-[#2a2118] shadow-xl md:grid md:grid-cols-2">
            <div className="min-h-[420px] bg-[url('https://images.unsplash.com/photo-1606811971618-4486d14f3f99?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center" />

            <div className="flex flex-col justify-center p-8 md:p-14">
            <p className="text-sm uppercase tracking-[0.3em] text-[#d6b16a]">
                {t.home.practiceLabel}
            </p>

            <h2 className="mt-4 font-serif text-4xl leading-tight text-white md:text-5xl">
                {t.home.practiceTitle}
            </h2>

            <p className="mt-6 text-lg leading-8 text-[#efe7dc]">
                {t.home.practiceText}
            </p>

            <div className="mt-8">
                <a
                href="#kontakt"
                className="inline-flex rounded-lg bg-[#b08a45] px-6 py-3 text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#9a7638] hover:shadow-lg"
                >
                {t.home.infoTitle}
                </a>
            </div>
            </div>
        </div>
        </section>
        </ScrollReveal>
        <ScrollReveal>
        <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="rounded-3xl bg-white p-8 shadow-sm md:p-12">
            <div className="max-w-2xl">
            <p className="text-sm uppercase tracking-[0.3em] text-[#b08a45]">
                {t.home.infoLabel}
            </p>

            <h2 className="mt-4 break-words font-serif text-3xl leading-tight text-[#2a2118] sm:text-4xl md:text-5xl">
                {t.home.infoTitle}
            </h2>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.home.patientCards.map((item) => (
                <div
                    key={item.title}
                    className="rounded-2xl border border-[#eadfce] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#b08a45] hover:shadow-lg"
                >
                    <h3 className="text-lg font-medium text-[#2a2118]">
                        {item.title}
                    </h3>

                    <p className="mt-3 whitespace-pre-line text-sm leading-6 text-[#5a5a5a]">
                        {item.text}
                    </p>
                </div>
            ))}
            </div>
        </div>
        </section>
        </ScrollReveal>
        <ScrollReveal>
        <section
        id="kontakt"
        className="mx-auto max-w-7xl px-6 pb-24"
        >
        <div className="grid gap-8 md:grid-cols-2">

            {/* LEFT-SIDE WITH "KONTAKT" */}

            <div className="rounded-3xl bg-white p-8 shadow-sm md:p-10">
            <p className="text-sm uppercase tracking-[0.3em] text-[#b08a45]">
                {t.home.contactLabel}
            </p>

            <h2 className="mt-4 font-serif text-4xl text-[#2a2118]">
                {t.home.contactTitle}
            </h2>

            <div className="mt-8 space-y-6">

                <div>
                <h3 className="font-medium text-[#2a2118]">
                    {t.home.address}
                </h3>
                <p className="mt-2 text-[#5a5a5a]">
                    Musterstraße 123
                    <br />
                    80331 München
                </p>
                </div>

                <div>
                <h3 className="font-medium text-[#2a2118]">
                   {t.home.openingHours}
                </h3>

                <div className="mt-2 space-y-1 text-[#5a5a5a]">
                    <p>Mo–Fr: 08:00 – 18:00</p>
                    <p>Sa: Nach Vereinbarung</p>
                    <p>So: Geschlossen</p>
                </div>
                </div>

                <div>
                <h3 className="font-medium text-[#2a2118]">
                    {t.home.parking}
                </h3>

                <p className="mt-2 text-[#5a5a5a]">
                    {t.home.parkingText}
                </p>
                </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
                <a
                href="tel:+490000000000"
                className="rounded-lg border border-[#b08a45] px-5 py-3 text-[#b08a45] transition-all duration-300 hover:bg-[#b08a45] hover:text-white"
                >
                {t.buttons.call}
                </a>

                <a
                href="mailto:info@litdent.de"
                className="rounded-lg border border-[#b08a45] px-5 py-3 text-[#b08a45] transition-all duration-300 hover:bg-[#b08a45] hover:text-white"
                >
                {t.buttons.email}
                </a>

                <a
                href="https://example.com"
                target="_blank"
                className="rounded-lg bg-[#b08a45] px-5 py-3 text-white transition-all duration-300 hover:bg-[#9a7638]"
                >
                {t.home.onlineAppointment}
                </a>
            </div>
            </div>

            {/* RIGHT-SIDE WITH THE GOOGLE MAP */}

            <div className="overflow-hidden rounded-3xl shadow-sm">
            <iframe
                title="map"
                className="h-full min-h-[500px] w-full"
                loading="lazy"
                src="https://maps.google.com/maps?q=Munich&t=&z=13&ie=UTF8&iwloc=&output=embed"
            />
            </div>

        </div>
        </section>
        </ScrollReveal>
    </main>
    </PageTransition>
  );
}

export default Home;