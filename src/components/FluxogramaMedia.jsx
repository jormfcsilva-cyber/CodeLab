
function FluxogramaMedia() {
    return (
        <div className="text-center my-4">

            <svg
                viewBox="0 0 340 350"
                width="100%"
                style={{ maxWidth: "400px" }}
                role="img"
                aria-label="Fluxograma do cálculo da média de duas notas"
            >

                <defs>
                    <marker
                        id="seta-media"
                        markerWidth="7"
                        markerHeight="7"
                        refX="6"
                        refY="3"
                        orient="auto"
                    >
                        <path
                            d="M0 0 L6 3 L0 6 Z"
                            fill="#247650"
                        />
                    </marker>
                </defs>

                {/* Símbolos do fluxograma */}

                <g
                    stroke="#247650"
                    strokeWidth="1.6"
                    fill="#e4f1e8"
                >

                    {/* Início */}
                    <rect
                        x="115" y="10"
                        width="110" height="40"
                        rx="20"
                    />

                    {/* Entrada de dados */}
                    <polygon
                        points="75,80 285,80 265,125 55,125"
                    />

                    {/* Processamento */}
                    <rect
                        x="45" y="155"
                        width="250" height="45"
                    />

                    {/* Saída de dados */}
                    <polygon
                        points="75,230 285,230 265,275 55,275"
                    />

                    {/* Fim */}
                    <rect
                        x="115" y="305"
                        width="110" height="40"
                        rx="20"
                    />

                </g>

                {/* Setas de ligação */}

                {[50, 125, 200, 275].map((y) => (
                    <line
                        key={y}
                        x1="170"
                        y1={y}
                        x2="170"
                        y2={y + 28}
                        stroke="#247650"
                        strokeWidth="1.6"
                        markerEnd="url(#seta-media)"
                    />
                ))}

                {/* Texto dos símbolos */}

                <g
                    fill="#18543e"
                    fontSize="13"
                    textAnchor="middle"
                >
                    <text x="170" y="35">
                        Início
                    </text>

                    <text x="170" y="107">
                        Ler nota1, nota2
                    </text>

                    <text x="170" y="182">
                        media ← (nota1 + nota2) / 2
                    </text>

                    <text x="170" y="257">
                        Escrever media
                    </text>

                    <text x="170" y="330">
                        Fim
                    </text>
                </g>

            </svg>

        </div>
    );
}

export default FluxogramaMedia;
