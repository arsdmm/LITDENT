import { useEffect, useState } from "react";
import { HiOutlineCalendarDays } from "react-icons/hi2";

function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 500);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

return (
  <>
    {/* Book Appointment */}
    <a
      href="https://example.com"
      target="_blank"
      rel="noopener noreferrer"
      className={`fixed bottom-20 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-[#b08a45] text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#9a7638] md:hidden ${
        visible
          ? "opacity-100"
          : "pointer-events-none opacity-0"
      }`}
    >
      <HiOutlineCalendarDays size={22} />
    </a>

    {/* Scroll to top */}
    <button
      onClick={scrollToTop}
      className={`fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-[#b08a45] text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#9a7638] ${
        visible
          ? "opacity-100"
          : "pointer-events-none opacity-0"
      }`}
    >
      ↑
    </button>
  </>
);
}

export default ScrollToTop;