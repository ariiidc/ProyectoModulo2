import CarteleraInicio from "./CarteleraInicio";
import ListaInicio from "./ListaInicio";

const WebInicio = () => {
    return (
        <main className="inicio">
            <div className="container mx-auto px-4">
             <section>
                <CarteleraInicio></CarteleraInicio>
            </section>
            <h2 className="text-bold">En tendencia</h2>
            <section>
                <ListaInicio></ListaInicio>
            </section></div>
            
        </main>
    );
};

export default WebInicio;