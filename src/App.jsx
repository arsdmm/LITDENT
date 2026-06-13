import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import Team from "./pages/Team";
import Services from "./pages/Services";
import ScrollToTopOnRoute from "./components/ScrollToTopOnRoute";

function App() {
  return (
    <BrowserRouter>
      <ScrollToTopOnRoute />
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/team" element={<Team />} />
          <Route path="/leistungen" element={<Services />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;