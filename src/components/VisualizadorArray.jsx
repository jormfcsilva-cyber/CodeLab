import { Button } from "react-bootstrap";
import { FaTrashAlt } from "react-icons/fa";

function VisualizadorArray({
    lista = [],
    indiceAtivo = -1,
    indicesComparados = [],
    onRemover
}) {

    function obterEstilo(indice) {

        // Elementos em comparação no Bubble Sort
        if (indicesComparados.includes(indice)) {
            return {
                backgroundColor: "#ffe5a0",
                borderColor: "#e0a800",
                color: "#856404"
            };
        }

        // Elemento encontrado na pesquisa
        if (indice === indiceAtivo) {
            return {
                backgroundColor: "#cfe2ff",
                borderColor: "#0d6efd",
                color: "#084298"
            };
        }

        // Elemento normal
        return {
            backgroundColor: "#e2f0e9",
            borderColor: "#247650",
            color: "#18543e"
        };
    }

    return (
        <div className="my-4">

            <h5 className="text-center mb-4">
                Representação visual do array
            </h5>

            <div className="d-flex flex-wrap justify-content-center gap-3">

                {lista.map((valor, indice) => (

                    <div
                        key={indice}
                        className="text-center"
                    >

                        <small className="text-muted">
                            [{indice}]
                        </small>

                        <div
                            className="rounded shadow-sm"
                            style={{
                                minWidth: "65px",
                                padding: "15px",
                                fontSize: "22px",
                                fontWeight: "bold",
                                border: "2px solid",
                                transition: "all 0.3s ease",
                                ...obterEstilo(indice)
                            }}
                        >
                            {valor}
                        </div>

                        {onRemover && (
                            <Button
                                variant="outline-danger"
                                size="sm"
                                className="mt-2"
                                title={`Remover elemento ${valor}`}
                                aria-label={`Remover elemento no índice ${indice}`}
                                onClick={() => onRemover(indice)}
                            >
                                <FaTrashAlt />
                            </Button>
                        )}

                    </div>

                ))}

            </div>

            {lista.length === 0 && (
                <p className="text-center text-muted">
                    A lista encontra-se vazia.
                </p>
            )}

            <p className="text-center text-muted mt-3">
                Número de elementos: {lista.length}
            </p>

            <div className="d-flex flex-wrap justify-content-center gap-3">

                <small>
                    🟢 Elemento normal
                </small>

                <small>
                    🔵 Elemento encontrado
                </small>

                <small>
                    🟡 Elementos em comparação
                </small>

            </div>

        </div>
    );
}

export default VisualizadorArray;