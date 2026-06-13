import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ScrollToTop from "../components/ScrollToTop";

function MainLayout() {
  return (
    <div className="min-h-screen bg-[#f7f1e8] text-[#1f1f1f]">
        <Navbar />
        <Outlet />
        <Footer />
        <ScrollToTop />
    </div>
  );
}

export default MainLayout;