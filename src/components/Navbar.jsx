import { Link, NavLink} from "react-router-dom";
import { useEffect, useState } from "react";
import { HiOutlineMenu, HiOutlineX} from "react-icons/hi";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";


function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
    const handleScroll = () => {
        setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
    }, []);
  const { language, setLanguage } = useLanguage();
  const t = translations[language];
  return (
    <header className="fixed left-0 top-0 z-50 w-full px-6 py-4">
      <nav className={`mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-6 py-4 backdrop-blur transition-all duration-300 ${
                        isScrolled
                            ? "bg-white/95 shadow-xl"
                            : "bg-white/85 shadow-sm"
                    }`}>
        <Link to="/" className="leading-none">
          <div className="font-serif text-2xl tracking-wide text-[#2a2118]">
            LIT DENT
          </div>
          <div className="text-[10px] uppercase tracking-[0.25em] text-[#9c7a3d]">
            Premium Dental Care
          </div>
        </Link>

        <div className="hidden items-center gap-8 text-sm uppercase tracking-wide md:flex">
        <NavLink
        to="/"
        className={({ isActive }) =>
            isActive
            ? "text-[#b08a45]"
            : "transition-colors hover:text-[#b08a45]"
        }
        >
        {t.nav.home}
        </NavLink>

        <NavLink
        to="/leistungen"
        className={({ isActive }) =>
            isActive
            ? "text-[#b08a45]"
            : "transition-colors hover:text-[#b08a45]"
        }
        >
        {t.nav.services}
        </NavLink>
        
        <NavLink
        to="/team"
        className={({ isActive }) =>
            isActive
            ? "text-[#b08a45]"
            : "transition-colors hover:text-[#b08a45]"
        }
        >
        {t.nav.team}
        </NavLink>

        <Link
            to="/#kontakt"
            className="transition-colors hover:text-[#b08a45]"
        >
            {t.nav.contact}
        </Link>
        </div>
        
        <div className="hidden items-center gap-2 md:flex">
            <button
                onClick={() => setLanguage("de")}
                className={`text-sm ${
                language === "de"
                    ? "text-[#b08a45] font-semibold"
                    : "text-gray-500"
                }`}
            >
                DE
            </button>

            <span>/</span>

            <button
                onClick={() => setLanguage("en")}
                className={`text-sm ${
                language === "en"
                    ? "text-[#b08a45] font-semibold"
                    : "text-gray-500"
                }`}
            >
                EN
            </button>
        </div>

        <a
          href="https://example.com"
          target="_blank"
          className="hidden rounded-lg bg-[#b08a45] px-5 py-3 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#9a7638] hover:shadow-lg md:block"
        >
          {t.buttons.book}
        </a>
        <button
        onClick={() => setIsOpen(!isOpen)}
        className="text-3xl md:hidden"
        >
        {isOpen ? <HiOutlineX /> : <HiOutlineMenu />}
        </button>
      </nav>
      {isOpen && (
        <div className="mt-4 rounded-2xl bg-white p-6 shadow-xl md:hidden">

            <div className="flex flex-col gap-5">

            <Link
                to="/"
                onClick={() => setIsOpen(false)}
                className="text-lg"
            >
                {t.nav.home}
            </Link>

            <Link
                to="/leistungen"
                onClick={() => setIsOpen(false)}
                className="text-lg"
            >
                {t.nav.services}
            </Link>

            <Link
                to="/team"
                onClick={() => setIsOpen(false)}
                className="text-lg"
            >
                {t.nav.team}
            </Link>

            <Link
                to="/#kontakt"
                onClick={() => setIsOpen(false)}
                className="text-lg"
            >
                {t.nav.contact}
            </Link>

            <a
                href="https://example.com"
                target="_blank"
                className="mt-4 rounded-xl bg-[#b08a45] px-5 py-4 text-center text-white"
            >
                {t.buttons.book}
            </a>
            </div>
        </div>
        )}
    </header>
  );
}

export default Navbar;