import { useState } from "react";
import logo from "../../assets/ONYX.png";
import { LuHeart } from "react-icons/lu";
import { NavLink } from "react-router-dom";
const Navbar = () => {
  const [abierto, setAbierto] = useState<boolean>(false);
  return (
    <header className="bg-(--bg-secondary) border-b border-(--border-primary)">
      <nav className="m-auto px-4 flex text-white items-center md:justify-between py-3">
        <div className="flex gap-4 flex-col w-full md:flex-row">
          <div className="flex justify-between">
            <NavLink to={"/"}>
              <img width="150" alt="logo onyx" className="" src={logo}></img>
            </NavLink>
            <button
              className="text-3xl md:hidden"
              onClick={() => setAbierto(!abierto)}
              aria-expanded={abierto}
              aria-label="Menú de navegación"
            >
              {abierto ? "✕" : "☰"}
            </button>
          </div>

          <div
            className={`${abierto ? "flex" : "hidden"} gap-7 flex-col md:flex md:flex-row md:items-center
  md:justify-between md:flex-1` }
          >
            <ul className=" text-(--text-secondary) font-bold gap-4 md:flex md:items-center ">
              <li className="mb-3 md:mb-0">
                <NavLink to={"/"}>Inicio</NavLink>
              </li>
              <li className="mb-3 md:mb-0">
                <NavLink to="/Catalogo">Catálogo</NavLink>
              </li>
              <li className="mb-3 md:mb-0">
                <NavLink to={"/Deseos"}className="flex items-center gap-1">
                  <LuHeart />
                  Deseos (0)
                </NavLink>
              </li>
            </ul>
            <NavLink to={"/Login"} className="font-bold bg-(--primary) rounded-xl border-2 border-(--primary-hover) md:mr-3 py-2 px-4 [&:hover]:bg-(--primary-hover)">
              Iniciar Sesion
            </NavLink>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
