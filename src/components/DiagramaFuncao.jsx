
function DiagramaFuncao({
    nome,
    a,
    b,
    resultado
}) {

    const verde = "#247650";
    const fundo = "#e4f1e8";

    return (
        <div className="text-center my-4">

            <svg
                viewBox="0 0 400 280"
                width="100%"
                style={{ maxWidth: "480px" }}
                role="img"
                aria-label="Diagrama de execução de uma função"
            >

                <defs>
                    <marker
                        id="setaFuncao"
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

                {/* Argumentos */}

                <g
                    stroke={verde}
                    strokeWidth="1.5"
                    fill={fundo}
                >

                    <rect
                        x="40" y="10"
                        width="140" height="55"
                        rx="8"
                    />

                    <rect
                        x="220" y="10"
                        width="140" height="55"
                        rx="8"
                    />

                    {/* Função */}

                    <rect
                        x="85" y="115"
                        width="230" height="60"
                        rx="8"
                        fill="#d1e7dd"
                    />

                    {/* Resultado */}

                    <rect
                        x="110" y="225"
                        width="180" height="45"
                        rx="8"
                        fill="#a3d9b5"
                    />

                </g>

                {/* Setas */}

                <g
                    fill="none"
                    stroke={verde}
                    strokeWidth="1.5"
                    markerEnd="url(#setaFuncao)"
                >

                    <path d="M110 65 V90 H155 V115" />

                    <path d="M290 65 V90 H245 V115" />

                    <path d="M200 175 V225" />

                </g>

                {/* Texto */}

                <g
                    fontSize="14"
                    fill="#18543e"
                    textAnchor="middle"
                >

                    <text x="110" y="30">
                        Argumento a
                    </text>

                    <text x="110" y="51" fontWeight="bold">
                        {a}
                    </text>

                    <text x="290" y="30">
                        Argumento b
                    </text>

                    <text x="290" y="51" fontWeight="bold">
                        {b}
                    </text>

                    <text x="200" y="139" fontWeight="bold">
                        {nome}(a, b)
                    </text>

                    <text x="200" y="159">
                        Processamento
                    </text>

                    <text x="240" y="205">
                        return
                    </text>

                    <text x="200" y="243">
                        Resultado
                    </text>

                    <text x="200" y="261" fontWeight="bold">
                        {resultado}
                    </text>

                </g>

            </svg>

        </div>
    );
}

export default DiagramaFuncao;
