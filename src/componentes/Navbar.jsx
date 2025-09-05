import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-blue-900 text-white px-6 py-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold">Hule Construcción</h1>
        <ul className="flex space-x-6">
          <li><Link to="/">Inicio</Link></li>
          <li><Link to="/apoyos-para-puente">Apoyos para puente</Link></li>
          <li><Link to="/juntas-constructivas">Juntas constructivas</Link></li>
          <li><Link to="/aislante-acustico">Aislante acústico</Link></li>
          <li><Link to="/blog">Blog</Link></li>
          <li><Link to="/contacto">Contacto</Link></li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
