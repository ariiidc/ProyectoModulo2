import CarteleraInicio from "./CarteleraInicio";
import ListaInicio from "./ListaInicio";
import { LuMoveRight } from "react-icons/lu";
const WebInicio = () => {
  return (
    <div className="inicio mx-auto w-full min-w-0 max-w-238 px-4">
      <section>
        <CarteleraInicio></CarteleraInicio>
      </section>
      <section className="flex justify-between">
        <h3 className="font-bold text-xl">En tendencia</h3>
        <button className=" font-bold btnCatalogo flex gap-2 items-center">Ver catálogo<LuMoveRight /></button>
      </section>

      <section>
        <ListaInicio></ListaInicio>
      </section>
    </div>
  );
};

export default WebInicio;
