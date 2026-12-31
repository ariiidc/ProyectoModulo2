import CarteleraInicio from "./CarteleraInicio";
import ListaInicio from "./ListaInicio";

const WebInicio = () => {
    return (
        <div className="inicio mx-auto w-full max-w-238 px-4">
         <section>
            <CarteleraInicio></CarteleraInicio>
         </section>
         <h3 className="bold">En tendencia</h3>
         <section>
            <ListaInicio></ListaInicio>
            </section>   
        </div>
    );
};

export default WebInicio;
