import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Inicio from "./pages/Inicio";
import ApoyosPuente from "./pages/ApoyosPuente";
import JuntasConstructivas from "./pages/JuntasConstructivas";
import AislanteAcustico from "./pages/AislanteAcustico";
import Blog from "./pages/Blog";
import Contacto from "./pages/Contacto";

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/apoyos-para-puente" element={<ApoyosPuente />} />
            <Route path="/juntas-constructivas" element={<JuntasConstructivas />} />
            <Route path="/aislante-acustico" element={<AislanteAcustico />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/contacto" element={<Contacto />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
