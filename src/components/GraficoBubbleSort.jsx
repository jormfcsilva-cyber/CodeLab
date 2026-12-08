function GraficoBubbleSort({
    lista = [],
    indicesComparados = [],
    ordenado = false
}) {

    const maximo = Math.max(
        1,
        ...lista.map(valor => Math.abs(valor))
    );

    return (
        <div className="my-4">

            <h5 className="text-center mb-4">
                Visualização gráfica do Bubble Sort
            </h5>

            <div
                className="d-flex justify-content-center
                           align-items-end gap-2"
                style={{
                    minHeight: "250px",
                    overflowX: "auto"
                }}
            >

                {lista.map((valor, indice) => {

                    const emComparacao =
                        indicesComparados.includes(indice);

                    const altura = Math.max(
                        5,
                        Math.abs(valor) / maximo * 200
                    );

                    return (
                        <div
                            key={indice}
                            className="text-center"
                            style={{
                                flex: "1 0 35px",
                                maxWidth: "65px"
                            }}
                        >

                            <div className="fw-bold mb-2">
                                {valor}
                            </div>

                            <div
                                className="rounded-top shadow-sm"
                                style={{
                                    height: `${altura}px`,
                                    backgroundColor: emComparacao
                                        && !ordenado
                                        ? "#e9b949"
                                        : "#247650",
                                    transition: "all 0.4s ease"
                                }}
                            />

                            <small className="text-muted">
                                [{indice}]
                            </small>

                        </div>
                    );
                })}

            </div>

            <hr className="mt-1" />

            <div className="d-flex flex-wrap
                            justify-content-center gap-4">

                <small>🟢 Elementos da lista</small>

                <small>🟡 Elementos em comparação</small>

            </div>

            {lista.some(valor => valor < 0) && (
                <p className="text-center text-muted mt-2">
                    A altura das barras representa
                    o valor absoluto dos elementos.
                </p>
            )}

        </div>
    );
}

export default GraficoBubbleSort;