import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import residentEvil from "../../assets/residentEvilCartelera.png";
import GTA from "../../assets/GTACartelera.png";
import left4dead from "../../assets/left4deadCartelera.png";
import counter from "../../assets/counterStrikeCartelera.png";
import { LuHeart } from "react-icons/lu";
import { LuArrowUpRight } from "react-icons/lu";
import { LuSparkle } from "react-icons/lu";
import "../../App.css";
const CarteleraInicio = () => {
  return (
    <div className="">
      <Swiper
        navigation={true}
        modules={[Navigation]}
        className="mySwiper w-full min-w-0 max-w-full rounded-2xl my-5"
      >
        <SwiperSlide>
          <div>
            <img
              className="block w-full min-h-96 aspect-[4/5] md:aspect-auto rounded-2xl object-cover justify-self-center"
              src={residentEvil}
              alt="Cartelera Resident Evil"
            />
          </div>
          <div className="absolute inset-0 flex flex-col justify-end  gap-1 rounded-2xl bg-linear-to-r from-black/95 via-black/70 to-black/15 px-12 text-white sm:gap-3 sm:px-16 md:justify-center">
            <div className="mb-3 md:mb-0">
              <h3 className="text-xs sm:text-sm generosInicio flex gap-2 items-center">
               <LuSparkle /> Destacados | Aventura
              </h3>
              <h2 className="text-lg font-bold leading-tight sm:text-3xl">
                Grand Theft Auto: San Andreas
              </h2>
              <p className="hidden max-w-md text-sm sm:block">
                Ambientado en 1992, sigue a Carl "CJ" Johnson, quien regresa a
                Los Santos tras el asesinato de su madre y debe recuperar el
                control de las calles.
              </p>
              <div className="flex items-center gap-3 text-sm sm:text-base">
                <h3>$50.99</h3>
                <button className="flex items-center gap-1 boton-detalles py-2 px-3 rounded-xl">
                  Detalles <LuArrowUpRight />
                </button>
                <button
                  aria-label="Agregar a deseos"
                  className="corazonboton p-3 rounded-xl"
                >
                  <LuHeart />
                </button>
              </div>
            </div>
          </div>
        </SwiperSlide>
         <SwiperSlide>
          <div>
            <img
              className="block w-full min-h-96 aspect-[4/5] md:aspect-auto rounded-2xl object-cover justify-self-center"
              src={GTA}
              alt="Cartelera GTA"
            />
          </div>
          <div className="absolute inset-0 flex flex-col justify-end  gap-1 rounded-2xl bg-linear-to-r from-black/95 via-black/70 to-black/15 px-12 text-white sm:gap-3 sm:px-16 md:justify-center">
            <div className="mb-3 md:mb-0">
              <h3 className="text-xs sm:text-sm generosInicio flex gap-2 items-center">
              <LuSparkle />  Destacados | Aventura
              </h3>
              <h2 className="text-lg font-bold leading-tight sm:text-3xl">
                Grand Theft Auto: San Andreas
              </h2>
              <p className="hidden max-w-md text-sm sm:block">
                Ambientado en 1992, sigue a Carl "CJ" Johnson, quien regresa a
                Los Santos tras el asesinato de su madre y debe recuperar el
                control de las calles.
              </p>
              <div className="flex items-center gap-3 text-sm sm:text-base">
                <h3>$50.99</h3>
                <button className="flex items-center gap-1 boton-detalles py-2 px-3 rounded-xl">
                  Detalles <LuArrowUpRight />
                </button>
                <button
                  aria-label="Agregar a deseos"
                  className="corazonboton p-3 rounded-xl"
                >
                  <LuHeart />
                </button>
              </div>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div>
            <img
              className="block w-full min-h-96 aspect-[4/5] md:aspect-auto rounded-2xl object-cover justify-self-center"
              src={counter}
              alt="Cartelera Counter-Strike"
            />
          </div>
          <div className="absolute inset-0 flex flex-col justify-end  gap-1 rounded-2xl bg-linear-to-r from-black/95 via-black/70 to-black/15 px-12 text-white sm:gap-3 sm:px-16 md:justify-center">
            <div className="mb-3 md:mb-0">
              <h3 className="text-xs sm:text-sm generosInicio flex gap-2 items-center">
               <LuSparkle /> Destacados | Aventura
              </h3>
              <h2 className="text-lg font-bold leading-tight sm:text-3xl">
                Grand Theft Auto: San Andreas
              </h2>
              <p className="hidden max-w-md text-sm sm:block">
                Ambientado en 1992, sigue a Carl "CJ" Johnson, quien regresa a
                Los Santos tras el asesinato de su madre y debe recuperar el
                control de las calles.
              </p>
              <div className="flex items-center gap-3 text-sm sm:text-base">
                <h3>$50.99</h3>
                <button className="flex items-center gap-1 boton-detalles py-2 px-3 rounded-xl">
                  Detalles <LuArrowUpRight />
                </button>
                <button
                  aria-label="Agregar a deseos"
                  className="corazonboton p-3 rounded-xl"
                >
                  <LuHeart />
                </button>
              </div>
            </div>
          </div>
        </SwiperSlide>
         <SwiperSlide>
          <div>
            <img
              className="block w-full min-h-96 aspect-[4/5] md:aspect-auto rounded-2xl object-cover justify-self-center"
              src={left4dead}
              alt="Cartelera Left 4 Dead"
            />
          </div>
          <div className="absolute inset-0 flex flex-col justify-end  gap-1 rounded-2xl bg-linear-to-r from-black/95 via-black/70 to-black/15 px-12 text-white sm:gap-3 sm:px-16 md:justify-center">
            <div className="mb-3 md:mb-0">
              <h3 className="text-xs sm:text-sm generosInicio flex gap-2 items-center">
              <LuSparkle />Destacados | Aventura
              </h3>
              <h2 className="text-lg font-bold leading-tight sm:text-3xl">
                Grand Theft Auto: San Andreas
              </h2>
              <p className="hidden max-w-md text-sm sm:block">
                Ambientado en 1992, sigue a Carl "CJ" Johnson, quien regresa a
                Los Santos tras el asesinato de su madre y debe recuperar el
                control de las calles.
              </p>
              <div className="flex items-center gap-3 text-sm sm:text-base">
                <h3>$50.99</h3>
                <button className="flex items-center gap-1 boton-detalles py-2 px-3 rounded-xl">
                  Detalles <LuArrowUpRight />
                </button>
                <button
                  aria-label="Agregar a deseos"
                  className="corazonboton p-3 rounded-xl"
                >
                  <LuHeart />
                </button>
              </div>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default CarteleraInicio;
