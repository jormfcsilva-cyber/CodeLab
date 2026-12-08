
import { useState } from "react";

import {
    Card,
    Form,
    Button,
    Alert,
    ProgressBar
} from "react-bootstrap";

import { FaTrophy } from "react-icons/fa";
import useProgresso from "../hooks/useProgresso";

function Questionario({ titulo, perguntas, tema }) {

    const [indice, setIndice] = useState(0);
    const [resposta, setResposta] = useState(null);
    const [verificada, setVerificada] = useState(false);
    const [pontuacao, setPontuacao] = useState(0);
    const [terminado, setTerminado] = useState(false);

    const { registarResultado } = useProgresso();
    const [guardado, setGuardado] = useState(null);

    const perguntaAtual = perguntas[indice];

    function verificarResposta() {

        if (resposta === null || verificada) return;

        if (resposta === perguntaAtual.correta) {
            setPontuacao((anterior) => anterior + 1);
        }

        setVerificada(true);
    }

    function proximaPergunta() {

        if (indice + 1 < perguntas.length) {

            setIndice((anterior) => anterior + 1);
            setResposta(null);
            setVerificada(false);

        } else {

            const sucesso = registarResultado(
                tema,
                pontuacao,
                perguntas.length
            );

            setGuardado(sucesso);
            setTerminado(true);
        }
    }

    function reiniciar() {

        setIndice(0);
        setResposta(null);
        setVerificada(false);
        setPontuacao(0);
        setTerminado(false);
        setGuardado(null);
    }

    const classificacao =
        (pontuacao / perguntas.length) * 20;

    return (
        <Card className="mb-4 shadow-sm">

            <Card.Body>

                <h3 className="titulo-principal">
                    {titulo}
                </h3>

                {!terminado ? (

                    <>

                        <div className="d-flex justify-content-between mb-2">

                            <span>
                                Questão {indice + 1} de {perguntas.length}
                            </span>

                            <span>
                                Certas: {pontuacao}
                            </span>

                        </div>

                        <ProgressBar
                            variant="success"
                            now={((indice + 1) / perguntas.length) * 100}
                            className="mb-4"
                        />

                        <h5 className="mb-3">
                            {perguntaAtual.pergunta}
                        </h5>

                        {perguntaAtual.opcoes.map((opcao, i) => (

                            <Form.Check
                                key={i}
                                type="radio"
                                id={`questao-${perguntaAtual.id}-${i}`}
                                name={`questao-${perguntaAtual.id}`}
                                label={opcao}
                                checked={resposta === i}
                                disabled={verificada}
                                onChange={() => setResposta(i)}
                                className="mb-2"
                            />

                        ))}

                        {!verificada ? (

                            <Button
                                variant="success"
                                className="mt-3"
                                disabled={resposta === null}
                                onClick={verificarResposta}
                            >
                                Verificar resposta
                            </Button>

                        ) : (

                            <>

                                <Alert
                                    variant={
                                        resposta === perguntaAtual.correta
                                            ? "success"
                                            : "danger"
                                    }
                                    className="mt-3"
                                >

                                    <strong>
                                        {resposta === perguntaAtual.correta
                                            ? "Resposta correta!"
                                            : "Resposta incorreta."}
                                    </strong>

                                    <p className="mt-2 mb-0">
                                        {perguntaAtual.explicacao}
                                    </p>

                                </Alert>

                                <Button
                                    variant="success"
                                    onClick={proximaPergunta}
                                >
                                    {indice + 1 === perguntas.length
                                        ? "Ver resultado"
                                        : "Próxima questão"}
                                </Button>

                            </>

                        )}

                    </>

                ) : (

                    <div className="text-center py-4">

                        <FaTrophy size={60} color="#247650" />

                        <h3 className="mt-3">
                            Questionário concluído!
                        </h3>

                        <p>
                            Respondeste corretamente a {pontuacao} de{" "}
                            {perguntas.length} questões.
                        </p>

                        <h2 className="text-success">

                            {classificacao.toLocaleString("pt-PT", {
                                maximumFractionDigits: 2
                            })} / 20 valores

                        </h2>

                        {guardado === true && (
                            <Alert variant="success" className="mt-3">
                                Resultado guardado no teu progresso!
                            </Alert>
                        )}

                        {guardado === false && (
                            <Alert variant="warning" className="mt-3">
                                Não foi possível guardar o resultado.
                            </Alert>
                        )}

                        <Button
                            variant="outline-success"
                            className="mt-3"
                            onClick={reiniciar}
                        >
                            Repetir questionário
                        </Button>

                    </div>

                )}

            </Card.Body>

        </Card>
    );
}

export default Questionario;
