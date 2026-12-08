import { useState } from "react";

import {
    Card,
    Row,
    Col,
    Button,
    Alert,
    Badge,
    ProgressBar,
    ButtonGroup
} from "react-bootstrap";

import {
    FaCar,
    FaMotorcycle,
    FaChargingStation,
    FaSitemap,
    FaCode,
    FaRedo
} from "react-icons/fa";

import {
    Veiculo,
    Automovel,
    Motociclo,
    VeiculoEletrico
} from "../utils/veiculos";

// Criar as instâncias das subclasses

function criarVeiculo(tipo) {

    switch (tipo) {

        case "automovel":
            return new Automovel("Audi", "A3", 2018, 5);

        case "motociclo":
            return new Motociclo("Honda", "VFR 750", 1997, 750);

        case "eletrico":
            return new VeiculoEletrico("Tesla", "Model 3", 2019, 80);

        default:
            return new Automovel("Audi", "A3", 2018, 5);
    }
}

// Configuração visual das subclasses

const configuracoes = {

    automovel: {
        nome: "Automovel",
        icone: FaCar,
        atributo: "portas",
        metodo: "abrirBagageira()"
    },

    motociclo: {
        nome: "Motociclo",
        icone: FaMotorcycle,
        atributo: "cilindrada",
        metodo: "verificarCilindrada()"
    },

    eletrico: {
        nome: "VeiculoEletrico",
        icone: FaChargingStation,
        atributo: "bateria",
        metodo: "carregar()"
    }
};

function SimuladorHeranca() {

    const [tipo, setTipo] = useState("automovel");

    const [veiculo, setVeiculo] = useState(
        () => criarVeiculo("automovel")
    );

    const [resultado, setResultado] = useState("");

    const [metodoExecutado, setMetodoExecutado] = useState("");

    const configuracao = configuracoes[tipo];

    const Icone = configuracao.icone;

    // Selecionar uma subclasse

    function selecionarVeiculo(novoTipo) {

        setTipo(novoTipo);
        setVeiculo(criarVeiculo(novoTipo));
        setResultado("");
        setMetodoExecutado("");
    }

    // Executar métodos herdados

    function executarMetodoHerdado(metodo) {

        if (metodo === "apresentar") {

            setResultado(veiculo.apresentar());

        } else {

            setResultado(veiculo.ligar());
        }

        setMetodoExecutado(`veiculo.${metodo}()`);
    }

    // Executar métodos específicos

    function executarMetodoEspecifico() {

        switch (tipo) {

            case "automovel":

                setResultado(veiculo.abrirBagageira());
                break;

            case "motociclo":

                setResultado(veiculo.verificarCilindrada());
                break;

            case "eletrico": {

                // Criar uma nova instância para respeitar
                // a imutabilidade do estado em React

                const novoVeiculo = new VeiculoEletrico(
                    veiculo.marca,
                    veiculo.modelo,
                    veiculo.ano,
                    veiculo.bateria
                );

                setResultado(novoVeiculo.carregar());
                setVeiculo(novoVeiculo);

                break;
            }

            default:
                break;
        }

        setMetodoExecutado(
            `veiculo.${configuracao.metodo}`
        );
    }

    // Reiniciar o simulador

    function reiniciar() {

        selecionarVeiculo("automovel");
    }

    return (

        <div className="my-4">

            <h4 className="text-center mb-4">
                Simulador de Herança
            </h4>

            {/* Seleção da subclasse */}

            <Card className="shadow-sm mb-4">

                <Card.Body>

                    <h5 className="text-success mb-3">

                        <FaSitemap className="me-2" />

                        Seleciona uma subclasse

                    </h5>

                    <ButtonGroup className="w-100 flex-wrap">

                        <Button
                            variant={
                                tipo === "automovel"
                                    ? "success"
                                    : "outline-success"
                            }
                            onClick={() =>
                                selecionarVeiculo("automovel")
                            }
                        >

                            <FaCar className="me-2" />

                            Automóvel

                        </Button>

                        <Button
                            variant={
                                tipo === "motociclo"
                                    ? "success"
                                    : "outline-success"
                            }
                            onClick={() =>
                                selecionarVeiculo("motociclo")
                            }
                        >

                            <FaMotorcycle className="me-2" />

                            Motociclo

                        </Button>

                        <Button
                            variant={
                                tipo === "eletrico"
                                    ? "success"
                                    : "outline-success"
                            }
                            onClick={() =>
                                selecionarVeiculo("eletrico")
                            }
                        >

                            <FaChargingStation className="me-2" />

                            Elétrico

                        </Button>

                    </ButtonGroup>

                </Card.Body>

            </Card>

            {/* Identificação do objeto */}

            <Card className="shadow-sm mb-4 border-success">

                <Card.Body className="text-center py-4">

                    <Icone
                        size={65}
                        color="#247650"
                    />

                    <h2 className="titulo-principal mt-3">

                        {veiculo.marca} {veiculo.modelo}

                    </h2>

                    <Badge bg="success" className="mb-2">

                        Instância de {configuracao.nome}

                    </Badge>

                    <div className="text-muted">

                        Herda da classe Veiculo

                    </div>

                </Card.Body>

            </Card>

            {/* Comparação dos atributos */}

            <Row className="g-4 mb-4">

                <Col md={6}>

                    <Card className="shadow-sm h-100 border-success">

                        <Card.Header
                            className="text-white"
                            style={{
                                backgroundColor: "#247650"
                            }}
                        >

                            Atributos herdados

                        </Card.Header>

                        <Card.Body>

                            <p className="text-muted">
                                Superclasse Veiculo
                            </p>

                            <p>
                                <strong>marca:</strong>{" "}
                                {veiculo.marca}
                            </p>

                            <p>
                                <strong>modelo:</strong>{" "}
                                {veiculo.modelo}
                            </p>

                            <p className="mb-0">
                                <strong>ano:</strong>{" "}
                                {veiculo.ano}
                            </p>

                        </Card.Body>

                    </Card>

                </Col>

                <Col md={6}>

                    <Card className="shadow-sm h-100 border-primary">

                        <Card.Header className="bg-primary text-white">

                            Atributo específico

                        </Card.Header>

                        <Card.Body>

                            <p className="text-muted">

                                Subclasse {configuracao.nome}

                            </p>

                            {tipo === "automovel" && (

                                <>

                                    <h6>Número de portas</h6>

                                    <h2 className="text-primary">

                                        {veiculo.portas}

                                    </h2>

                                </>

                            )}

                            {tipo === "motociclo" && (

                                <>

                                    <h6>Cilindrada</h6>

                                    <h2 className="text-primary">

                                        {veiculo.cilindrada} cm³

                                    </h2>

                                </>

                            )}

                            {tipo === "eletrico" && (

                                <>

                                    <h6>Carga da bateria</h6>

                                    <h2 className="text-success">

                                        {veiculo.bateria}%

                                    </h2>

                                    <ProgressBar
                                        now={veiculo.bateria}
                                        label={`${veiculo.bateria}%`}
                                        variant="success"
                                        animated={veiculo.bateria < 100}
                                    />

                                </>

                            )}

                        </Card.Body>

                    </Card>

                </Col>

            </Row>

            {/* Métodos herdados */}

            <Card className="shadow-sm mb-4">

                <Card.Body>

                    <h5 className="text-success">

                        Métodos herdados

                    </h5>

                    <p>

                        Estes métodos pertencem à superclasse
                        Veiculo e estão disponíveis em todas
                        as subclasses.

                    </p>

                    <Row className="g-3">

                        <Col sm={6}>

                            <Button
                                variant="outline-success"
                                className="w-100"
                                onClick={() =>
                                    executarMetodoHerdado("apresentar")
                                }
                            >

                                apresentar()

                            </Button>

                        </Col>

                        <Col sm={6}>

                            <Button
                                variant="outline-success"
                                className="w-100"
                                onClick={() =>
                                    executarMetodoHerdado("ligar")
                                }
                            >

                                ligar()

                            </Button>

                        </Col>

                    </Row>

                </Card.Body>

            </Card>

            {/* Método específico */}

            <Card className="shadow-sm mb-4">

                <Card.Body>

                    <h5 className="text-primary">

                        Método específico

                    </h5>

                    <p>

                        Este método foi definido na subclasse{" "}
                        <strong>{configuracao.nome}</strong>.

                    </p>

                    <Button
                        variant="primary"
                        className="w-100"
                        onClick={executarMetodoEspecifico}
                    >

                        <Icone className="me-2" />

                        {configuracao.metodo}

                    </Button>

                </Card.Body>

            </Card>

            {/* Resultado da execução */}

            {resultado && (

                <Card className="shadow-sm mb-4 border-success">

                    <Card.Body>

                        <h5 className="text-success">

                            Resultado da execução

                        </h5>

                        <pre className="bg-dark text-light p-3 rounded">

                            <code>{metodoExecutado}</code>

                        </pre>

                        <Alert
                            variant="success"
                            className="mb-0"
                        >

                            {resultado}

                        </Alert>

                    </Card.Body>

                </Card>

            )}

            {/* Representação da herança */}

            <Card className="shadow-sm mb-4">

                <Card.Body>

                    <h5 className="text-success">

                        <FaCode className="me-2" />

                        Representação em JavaScript

                    </h5>

                    <pre className="bg-dark text-light p-3 rounded">

                        <code>{`class ${configuracao.nome} extends Veiculo {

    // Atributos e métodos herdados

    // Atributo específico:
    // ${configuracao.atributo}

    // Método específico:
    // ${configuracao.metodo}
}`}</code>

                    </pre>

                    <h6>Verificação da herança</h6>

                    <pre className="bg-dark text-light p-3 rounded">

                        <code>{`veiculo instanceof Veiculo
// Resultado: ${veiculo instanceof Veiculo}

veiculo instanceof ${configuracao.nome}
// Resultado: ${veiculo instanceof {
                                automovel: Automovel,
                                motociclo: Motociclo,
                                eletrico: VeiculoEletrico
                            }[tipo]}`}</code>

                    </pre>

                    <Alert variant="success" className="mb-0">

                        O objeto pertence à sua subclasse
                        e também é uma instância da superclasse Veiculo.

                    </Alert>

                </Card.Body>

            </Card>

            {/* Reiniciar */}

            <Button
                variant="outline-secondary"
                onClick={reiniciar}
            >

                <FaRedo className="me-2" />

                Reiniciar simulador

            </Button>

        </div>

    );
}

export default SimuladorHeranca;