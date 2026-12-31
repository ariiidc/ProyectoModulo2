import JuegoInicio from "./JuegoInicio";

const ListaInicio = () => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 justify-center items-center my-3">
          <JuegoInicio></JuegoInicio>
          <JuegoInicio></JuegoInicio>
        </div>
    );
};

export default ListaInicio;