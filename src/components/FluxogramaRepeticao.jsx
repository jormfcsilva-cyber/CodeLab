
function FluxogramaRepeticao({ passo = 0 }) {

    const verde = "#247650";
    const fundo = "#e4f1e8";
    const destaque = "#a3d9b5";

    return (
        <div className="text-center my-4">

            <svg
                viewBox="0 0 420 450"
                width="100%"
                style={{ maxWidth: "480px" }}
                role="img"
                aria-label="Fluxograma de uma estrutura de repetição"
            >

                <defs>
                    <marker
                        id="setaRepeticao"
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

                {/* Símbolos */}

                <g
                    stroke={verde}
                    strokeWidth="1.5"
                    fill={fundo}
                >

                    <rect
                        x="110" y="5"
                        width="100" height="35"
                        rx="18"
                    />

                    <polygon
                        points="85,60 245,60 235,100 75,100"
                    />

                    <rect
                        x="105" y="120"
                        width="110" height="35"
                    />

                    <polygon
                        points="160,175 235,215 160,255 85,215"
                        fill="#fff3cd"
                    />

                    <polygon
                        points="65,280 265,280 255,320 55,320"
                        fill={
                            passo > 0 && passo < 10
                                ? destaque
                                : fundo
                        }
                    />

                    <rect
                        x="100" y="345"
                        width="120" height="35"
                        fill={
                            passo > 0 && passo < 10
                                ? destaque
                                : fundo
                        }
                    />

                    <rect
                        x="295" y="195"
                        width="95" height="40"
                        rx="20"
                        fill={passo === 10 ? destaque : fundo}
                        strokeWidth={passo === 10 ? 3 : 1.5}
                    />

                </g>

                {/* Ligações */}

                <g
                    fill="none"
                    stroke={verde}
                    strokeWidth="1.5"
                    markerEnd="url(#setaRepeticao)"
                >

                    <path d="M160 40 V60" />
                    <path d="M160 100 V120" />
                    <path d="M160 155 V175" />

                    <path
                        d="M160 255 V280"
                        strokeWidth={
                            passo > 0 && passo < 10 ? 3 : 1.5
                        }
                    />

                    <path d="M160 320 V345" />

                    <path
                        d="M160 380 V410 H25 V215 H85"
                        strokeWidth={
                            passo > 0 && passo < 10 ? 3 : 1.5
                        }
                    />

                    <path
                        d="M235 215 H295"
                        strokeWidth={passo === 10 ? 3 : 1.5}
                    />

                </g>

                {/* Texto */}

                <g
                    fontSize="13"
                    fill="#18543e"
                    textAnchor="middle"
                >

                    <text x="160" y="27">Início</text>

                    <text x="160" y="85">
                        Ler número
                    </text>

                    <text x="160" y="142">
                        i ← 1
                    </text>

                    <text x="160" y="219">
                        i ≤ 10?
                    </text>

                    <text x="180" y="271">Sim</text>

                    <text x="265" y="205">Não</text>

                    <text x="160" y="304">
                        Escrever número × i
                    </text>

                    <text x="160" y="367">
                        i ← i + 1
                    </text>

                    <text x="342" y="220">Fim</text>

                </g>

            </svg>

        </div>
    );
}

export default FluxogramaRepeticao;
