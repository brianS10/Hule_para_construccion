import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./componentes/Navbar";
import Footer from "./componentes/Footer";

import Inicio from "./paginas/Inicio";
import ApoyosPuente from "./paginas/ApoyosPuente";
import JuntasConstructivas from "./paginas/JuntasConstructivas";
import AislanteAcustico from "./paginas/AislanteAcustico";
import Blog from "./paginas/Blog";
import Contacto from "./paginas/Contacto";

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
