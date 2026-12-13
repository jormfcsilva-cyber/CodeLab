import { useState } from "react";

import {
    Alert,
    Button,
    Card
} from "react-bootstrap";

import {
    FaChartBar,
    FaFileImage,
    FaFilePdf,
    FaFileExcel,
    FaPrint
} from "react-icons/fa";

import {
    obterPeriodoProjeto,
    obterEscalaMensal,
    calcularBarraGantt,
    obterEstado,
    obterDataAtual,
    formatarData
} from "../services/servicoGantt";

import {
    exportarGanttPNG,
    exportarGanttExcel,
    imprimirGantt
} from "../services/servicoExportacaoGantt";


function DiagramaGantt({
    planeamento,
    tarefasVisiveis
}) {

    const [mensagem, setMensagem] =
        useState(null);

    const [ocupado, setOcupado] =
        useState(false);

    const periodo = obterPeriodoProjeto(
        planeamento.tarefas
    );

    const meses = obterEscalaMensal(periodo);

    const tarefas =
        tarefasVisiveis ?? planeamento.tarefas;

    const larguraMinima = Math.max(
        750,
        meses.length * 100 + 300
    );


    // Executar exportação

    async function executarExportacao(
        operacao,
        texto
    ) {

        setOcupado(true);
        setMensagem(null);

        try {

            await operacao(planeamento);

            setMensagem({
                tipo: "success",
                texto
            });

        } catch (erro) {

            setMensagem({
                tipo: "danger",
                texto: erro.message
            });

        } finally {

            setOcupado(false);
        }
    }


    return (

        <Card className="mb-4">

            <Card.Header>

                <FaChartBar className="me-2 text-success" />

                <strong>Diagrama de Gantt</strong>

            </Card.Header>

            <Card.Body>

                {!periodo ? (

                    <p className="text-muted mb-0">
                        Adiciona tarefas para gerar
                        o diagrama de Gantt.
                    </p>

                ) : (

                    <>

                        <p>

                            <strong>Período:</strong>
                            {" "}
                            {formatarData(periodo.inicio)}
                            {" — "}
                            {formatarData(periodo.fim)}

                            <br />

                            <strong>Duração total:</strong>
                            {" "}
                            {periodo.duracao} dias

                        </p>


                        {/* Escala temporal e barras */}

                        <div className="overflow-auto">

                            <div
                                style={{
                                    minWidth:
                                        `${larguraMinima}px`
                                }}
                            >

                                {/* Cabeçalho mensal */}

                                <div className="d-flex mb-2">

                                    <div
                                        style={{
                                            width: "240px",
                                            flexShrink: 0
                                        }}
                                    >

                                        <strong>Tarefa</strong>

                                    </div>

                                    <div
                                        className="position-relative flex-grow-1"
                                        style={{
                                            height: "36px"
                                        }}
                                    >

                                        {meses.map(mes => (

                                            <div
                                                key={mes.id}
                                                className="position-absolute text-center small text-white overflow-hidden"
                                                title={mes.nome}
                                                style={{
                                                    left:
                                                        `${mes.esquerda}%`,

                                                    width:
                                                        `${mes.largura}%`,

                                                    backgroundColor:
                                                        "#18543e",

                                                    borderRight:
                                                        "1px solid white",

                                                    height: "36px",

                                                    lineHeight: "36px",

                                                    whiteSpace: "nowrap"
                                                }}
                                            >

                                                {mes.nome}

                                            </div>

                                        ))}

                                    </div>

                                    <div
                                        className="small text-center"
                                        style={{
                                            width: "60px"
                                        }}
                                    >
                                        Execução
                                    </div>

                                </div>


                                {/* Tarefas */}

                                {tarefas.map(tarefa => {

                                    const barra =
                                        calcularBarraGantt(
                                            tarefa,
                                            periodo
                                        );

                                    const estado =
                                        obterEstado(tarefa);

                                    return (

                                        <div
                                            key={tarefa.id}
                                            className="d-flex align-items-center mb-2"
                                        >

                                            <div
                                                className="small pe-2"
                                                style={{
                                                    width: "240px",
                                                    flexShrink: 0
                                                }}
                                            >

                                                {tarefa.nome}

                                            </div>

                                            <div
                                                className="position-relative flex-grow-1"
                                                style={{
                                                    height: "30px"
                                                }}
                                            >

                                                {/* Grelha mensal */}

                                                {meses.map(
                                                    (mes, indice) => (

                                                        <div
                                                            key={mes.id}
                                                            className="position-absolute"
                                                            style={{
                                                                left:
                                                                    `${mes.esquerda}%`,

                                                                width:
                                                                    `${mes.largura}%`,

                                                                height: "100%",

                                                                backgroundColor:
                                                                    indice % 2 === 0
                                                                        ? "#edf3ef"
                                                                        : "#f8f9fa",

                                                                borderRight:
                                                                    "1px solid #dce3df"
                                                            }}
                                                        />

                                                    )
                                                )}


                                                {/* Barra planeada */}

                                                <div
                                                    className="position-absolute rounded overflow-hidden"
                                                    title={
                                                        `${tarefa.nome} | ` +
                                                        `${formatarData(tarefa.inicio)} — ` +
                                                        `${formatarData(tarefa.fim)} | ` +
                                                        `${estado}`
                                                    }
                                                    style={{
                                                        left:
                                                            `${barra.esquerda}%`,

                                                        width:
                                                            `${barra.largura}%`,

                                                        height: "24px",

                                                        top: "3px",

                                                        backgroundColor:
                                                            "#c5dfd1"
                                                    }}
                                                >

                                                    {/* Execução */}

                                                    <div
                                                        style={{
                                                            width:
                                                                `${tarefa.progresso}%`,

                                                            height: "100%",

                                                            backgroundColor:
                                                                estado === "Atrasada"
                                                                    ? "#dc3545"
                                                                    : "#247650"
                                                        }}
                                                    />

                                                </div>

                                            </div>

                                            <div
                                                className="small text-center"
                                                style={{
                                                    width: "60px"
                                                }}
                                            >

                                                {tarefa.progresso}%

                                            </div>

                                        </div>
                                    );
                                })}

                            </div>

                        </div>


                        {tarefas.length === 0 && (

                            <p className="text-muted">
                                Nenhuma tarefa corresponde
                                aos filtros selecionados.
                            </p>

                        )}


                        {/* Legenda */}

                        <div className="d-flex flex-wrap gap-3 small mt-3">

                            <span>
                                <span style={{ color: "#247650" }}>
                                    ■
                                </span>
                                {" "}Executado
                            </span>

                            <span>
                                <span style={{ color: "#c5dfd1" }}>
                                    ■
                                </span>
                                {" "}Planeado
                            </span>

                            <span>
                                <span style={{ color: "#dc3545" }}>
                                    ■
                                </span>
                                {" "}Execução em atraso
                            </span>

                        </div>

                        <small className="text-muted d-block mt-2">

                            Data de referência:
                            {" "}
                            {formatarData(obterDataAtual())}

                        </small>

                        <hr />


                        {/* Exportação avançada */}

                        <h5 className="text-success">

                            Exportar diagrama de Gantt

                        </h5>

                        <p className="small text-muted">

                            As exportações incluem todas
                            as tarefas do projeto,
                            independentemente dos filtros.

                        </p>

                        <div className="d-flex flex-wrap gap-2">

                            <Button
                                variant="outline-success"
                                disabled={ocupado}
                                onClick={() =>
                                    executarExportacao(
                                        exportarGanttPNG,
                                        "Imagem PNG gerada."
                                    )
                                }
                            >

                                <FaFileImage className="me-2" />

                                Exportar PNG

                            </Button>

                            <Button
                                variant="outline-danger"
                                disabled={ocupado}
                                onClick={() =>
                                    executarExportacao(
                                        imprimirGantt,
                                        "Seleciona Guardar como PDF na janela de impressão."
                                    )
                                }
                            >

                                <FaFilePdf className="me-2" />

                                Exportar PDF

                            </Button>

                            <Button
                                variant="outline-success"
                                disabled={ocupado}
                                onClick={() =>
                                    executarExportacao(
                                        exportarGanttExcel,
                                        "Ficheiro Excel gerado."
                                    )
                                }
                            >

                                <FaFileExcel className="me-2" />

                                Exportar Excel

                            </Button>

                            <Button
                                variant="outline-secondary"
                                disabled={ocupado}
                                onClick={() =>
                                    executarExportacao(
                                        imprimirGantt,
                                        "Janela de impressão aberta."
                                    )
                                }
                            >

                                <FaPrint className="me-2" />

                                Imprimir Gantt

                            </Button>

                        </div>

                        {ocupado && (

                            <p className="text-muted mt-3">
                                A preparar exportação...
                            </p>

                        )}

                        {mensagem && (

                            <Alert
                                variant={mensagem.tipo}
                                className="mt-3 mb-0"
                                dismissible
                                onClose={() =>
                                    setMensagem(null)
                                }
                            >

                                {mensagem.texto}

                            </Alert>

                        )}

                    </>
                )}

            </Card.Body>

        </Card>
    );
}

export default DiagramaGantt;