import spiderman from "../../assets/spidermanJuego.png";
import { LuHeart } from "react-icons/lu";
const JuegoInicio = () => {
  return (
    <div className="relative max-w-sm flex-col justify-self-center flex justify-center juegosInicio rounded-2xl overflow-hidden">
      <img className=""src={spiderman}></img>
      <div className="gap-4 m-4 md:justify-between md:flex lg:flex lg:justify-between ">
        <div className="">
          <p className="text-2xl mb-2">Spider-man 2</p>
          <p className="juegoTxt text-l mb-2">Accion</p>
        </div>
        <p className="text-xl flex font-bold mb-2">$25.88</p>
      </div>
      <button className=" text-white absolute flex top-3 right-3 corazonboton p-3 rounded-xl w-fit"><LuHeart /></button>
    </div>
  );
};

export default JuegoInicio;
