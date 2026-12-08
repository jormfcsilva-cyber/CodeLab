
function FluxogramaDecisao({ aprovado = null }) {

    const verde = "#247650";
    const vermelho = "#b02a37";
    const fundo = "#e4f1e8";

    return (
        <div className="text-center my-4">

            <svg
                viewBox="0 0 420 340"
                width="100%"
                style={{ maxWidth: "520px" }}
                role="img"
                aria-label="Fluxograma de aprovação de um aluno"
            >

                <defs>
                    <marker
                        id="setaDecisao"
                        markerWidth="7"
                        markerHeight="7"
                        refX="6"
                        refY="3"
                        orient="auto"
                    >
                        <path
                            d="M0 0 L6 3 L0 6Z"
                            fill={verde}
                        />
                    </marker>
                </defs>

                {/* Símbolos do fluxograma */}

                <g
                    stroke={verde}
                    strokeWidth="1.5"
                    fill={fundo}
                >

                    {/* Início */}

                    <rect
                        x="160" y="10"
                        width="100" height="35"
                        rx="18"
                    />

                    {/* Entrada de dados */}

                    <polygon
                        points="140,70 290,70 280,110 130,110"
                    />

                    {/* Decisão */}

                    <polygon
                        points="210,130 290,175 210,220 130,175"
                        fill="#fff3cd"
                    />

                    {/* Saída: aprovado */}

                    <polygon
                        points="25,245 165,245 155,285 15,285"
                        fill={
                            aprovado === true
                                ? "#a3d9b5"
                                : fundo
                        }
                        strokeWidth={
                            aprovado === true ? 3 : 1.5
                        }
                    />

                    {/* Saída: não aprovado */}

                    <polygon
                        points="265,245 405,245 395,285 255,285"
                        fill={
                            aprovado === false
                                ? "#f5b5bb"
                                : fundo
                        }
                        stroke={
                            aprovado === false
                                ? vermelho
                                : verde
                        }
                        strokeWidth={
                            aprovado === false ? 3 : 1.5
                        }
                    />

                    {/* Fim */}

                    <rect
                        x="160" y="305"
                        width="100" height="30"
                        rx="15"
                    />

                </g>

                {/* Linhas e setas */}

                <g
                    fill="none"
                    stroke={verde}
                    strokeWidth="1.5"
                    markerEnd="url(#setaDecisao)"
                >

                    <path d="M210 45 V70" />

                    <path d="M210 110 V130" />

                    <path
                        d="M130 175 H90 V245"
                        strokeWidth={
                            aprovado === true ? 4 : 1.5
                        }
                        opacity={
                            aprovado === false ? 0.25 : 1
                        }
                    />

                    <path
                        d="M290 175 H330 V245"
                        strokeWidth={
                            aprovado === false ? 4 : 1.5
                        }
                        stroke={
                            aprovado === false
                                ? vermelho
                                : verde
                        }
                        opacity={
                            aprovado === true ? 0.25 : 1
                        }
                    />

                    <path
                        d="M90 285 V320 H160"
                        opacity={
                            aprovado === false ? 0.25 : 1
                        }
                    />

                    <path
                        d="M330 285 V320 H260"
                        opacity={
                            aprovado === true ? 0.25 : 1
                        }
                    />

                </g>

                {/* Texto */}

                <g
                    fontSize="13"
                    fill="#18543e"
                    textAnchor="middle"
                >

                    <text x="210" y="32">Início</text>

                    <text x="210" y="94">
                        Ler classificação
                    </text>

                    <text x="210" y="179">
                        Nota ≥ 10?
                    </text>

                    <text x="88" y="165">Sim</text>

                    <text x="332" y="165">Não</text>

                    <text x="90" y="269">
                        Aprovado
                    </text>

                    <text x="330" y="269">
                        Não aprovado
                    </text>

                    <text x="210" y="324">Fim</text>

                </g>

            </svg>

        </div>
    );
}

export default FluxogramaDecisao;
