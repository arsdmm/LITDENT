import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";

function Footer() {
    const { language } = useLanguage();
    const t = translations[language];
  return (
    <footer className="border-t border-[#e8dcc8] bg-white">
      <div className="mx-auto max-w-7xl px-6 py-16">

        <div className="grid gap-12 md:grid-cols-4">

          <div>
            <h3 className="font-serif text-3xl text-[#2a2118]">
              LIT DENT
            </h3>

            <p className="mt-4 text-sm leading-7 text-[#5a5a5a]">
              {t.footer.description}
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-medium text-[#2a2118]">
              {t.footer.navigation}
            </h4>

            <div className="space-y-3 text-[#5a5a5a]">
              <Link className="block hover:text-[#b08a45]" to="/">
                {t.nav.home}
              </Link>

              <Link className="block hover:text-[#b08a45]" to="/leistungen">
                {t.nav.services}
              </Link>

              <Link className="block hover:text-[#b08a45]" to="/team">
                {t.nav.team}
              </Link>
            </div>
          </div>

          <div>
            <h4 className="mb-4 font-medium text-[#2a2118]">
              {t.footer.contact}
            </h4>

            <div className="space-y-3 text-[#5a5a5a]">
              <p>Musterstraße 123</p>
              <p>80331 München</p>
              <p>+49 123 456 789</p>
              <p>info@litdent.de</p>
            </div>
          </div>

          <div>
            <h4 className="mb-4 font-medium text-[#2a2118]">
              {t.footer.hours}
            </h4>

            <div className="space-y-3 text-[#5a5a5a]">
              <p>Mo–Fr: 08:00–18:00</p>
              <p>Sa: Nach Vereinbarung</p>
              <p>So: Geschlossen</p>
            </div>
          </div>

        </div>

        <div className="mt-12 border-t border-[#e8dcc8] pt-8 text-center text-sm text-[#8a8a8a]">
          © 2026 LIT DENT. {t.footer.rights}.
        </div>

      </div>
    </footer>
  );
}

export default Footer;