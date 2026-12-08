import {
    Container,
    Card,
    Row,
    Col,
    Alert,
    Table,
    Button
} from "react-bootstrap";

import {
    FaRandom,
    FaCode,
    FaCar,
    FaMotorcycle,
    FaChargingStation,
    FaArrowLeft,
    FaLaptopCode
} from "react-icons/fa";

import { Link } from "react-router-dom";

import SimuladorPolimorfismo from "../../components/SimuladorPolimorfismo";

import Questionario from "../../components/Questionario";

import questionarioPolimorfismo from "../../data/questionarioPolimorfismo";


// Diagrama de despacho dinâmico

function DiagramaPolimorfismo() {

    const classes = [
        {
            nome: "Automóvel",
            classe: "AutomovelPolimorfico",
            icone: FaCar,
            resultado: "Motor de combustão ligado."
        },
        {
            nome: "Motociclo",
            classe: "MotocicloPolimorfico",
            icone: FaMotorcycle,
            resultado: "Motor do motociclo ligado."
        },
        {
            nome: "Elétrico",
            classe: "EletricoPolimorfico",
            icone: FaChargingStation,
            resultado: "Sistema elétrico ativado."
        }
    ];

    return (

        <div className="my-4 text-center">

            <h5 className="text-success mb-4">
                Despacho dinâmico
            </h5>

            <div
                className="d-inline-block text-white rounded px-4 py-3"
                style={{
                    backgroundColor: "#247650"
                }}
            >

                <strong>veiculo.ligar()</strong>

            </div>

            <p className="text-muted small mt-2 mb-0">

                Chamada polimórfica

            </p>

            <svg
                viewBox="0 0 600 70"
                width="100%"
                height="70"
                aria-hidden="true"
                preserveAspectRatio="none"
                className="d-none d-md-block"
            >

                <g
                    stroke="#247650"
                    strokeWidth="2"
                    fill="none"
                >

                    <path d="M300 0 V35 H100 V65" />

                    <path d="M300 35 V65" />

                    <path d="M300 35 H500 V65" />

                    <path d="M94 57 L100 65 L106 57" />

                    <path d="M294 57 L300 65 L306 57" />

                    <path d="M494 57 L500 65 L506 57" />

                </g>

            </svg>

            <Row className="g-3 mt-2">

                {classes.map(classe => {

                    const Icone = classe.icone;

                    return (

                        <Col
                            key={classe.classe}
                            xs={12}
                            md={4}
                        >

                            <Card className="h-100 border-success">

                                <Card.Body>

                                    <Icone
                                        size={45}
                                        color="#247650"
                                        className="mb-3"
                                    />

                                    <h5>{classe.nome}</h5>

                                    <p
                                        className="text-muted small"
                                        style={{
                                            overflowWrap: "anywhere"
                                        }}
                                    >

                                        {classe.classe}

                                    </p>

                                    <hr />

                                    <h6 className="text-primary">

                                        ligar()

                                    </h6>

                                    <p className="mb-0">

                                        {classe.resultado}

                                    </p>

                                </Card.Body>

                            </Card>

                        </Col>

                    );

                })}

            </Row>

            <p className="text-muted small mt-3">

                Uma chamada comum, diferentes implementações.

            </p>

        </div>

    );
}


// Página Polimorfismo

function Polimorfismo() {

    return (

        <Container className="py-4">

            {/* Cabeçalho */}

            <div className="text-center mb-4">

                <FaRandom size={60} color="#247650" />

                <h1 className="titulo-principal mt-3">

                    Polimorfismo

                </h1>

                <p className="lead">

                    Uma interface comum,
                    diferentes comportamentos

                </p>

            </div>


            {/* 1. Aprender */}

            <Card className="shadow-sm mb-4">

                <Card.Body>

                    <h3 className="titulo-principal">

                        1. Aprender

                    </h3>

                    <p>

                        O polimorfismo é um dos pilares
                        fundamentais da Programação
                        Orientada a Objetos.

                    </p>

                    <p>

                        Permite que objetos de diferentes classes
                        respondam à mesma operação,
                        apresentando comportamentos específicos.

                    </p>

                    <Alert variant="success">

                        A palavra polimorfismo significa
                        muitas formas.

                        Em programação, uma mesma chamada
                        pode assumir diferentes comportamentos.

                    </Alert>

                    <Row className="g-3 my-3">

                        <Col md={6}>

                            <Card className="h-100 border-success">

                                <Card.Body>

                                    <FaCode
                                        size={35}
                                        color="#247650"
                                        className="mb-3"
                                    />

                                    <h5 className="text-success">

                                        Interface comum

                                    </h5>

                                    <p>

                                        Diferentes objetos disponibilizam
                                        um método com o mesmo nome
                                        e finalidade geral.

                                    </p>

                                    <pre className="bg-dark text-light p-3 rounded mb-0">

                                        <code>{`veiculo.ligar()`}</code>

                                    </pre>

                                </Card.Body>

                            </Card>

                        </Col>

                        <Col md={6}>

                            <Card className="h-100 border-primary">

                                <Card.Body>

                                    <FaRandom
                                        size={35}
                                        className="text-primary mb-3"
                                    />

                                    <h5 className="text-primary">

                                        Comportamento específico

                                    </h5>

                                    <p>

                                        Cada classe pode implementar
                                        esse método de acordo com
                                        as suas características.

                                    </p>

                                    <pre className="bg-dark text-light p-3 rounded mb-0">

                                        <code>{`automovel.ligar()
motociclo.ligar()
eletrico.ligar()`}</code>

                                    </pre>

                                </Card.Body>

                            </Card>

                        </Col>

                    </Row>

                    <DiagramaPolimorfismo />

                    <h5 className="mt-4">

                        Redefinição de métodos — Overriding

                    </h5>

                    <p>

                        Uma subclasse pode redefinir um método
                        herdado, fornecendo uma implementação
                        diferente da existente na superclasse.

                    </p>

                    <h5 className="mt-4">

                        Despacho dinâmico

                    </h5>

                    <p>

                        A implementação do método é determinada
                        em tempo de execução, de acordo com
                        o objeto que recebe a chamada.

                    </p>

                    <h5 className="mt-4">

                        Vantagens do polimorfismo

                    </h5>

                    <ul>
                        <li>Maior flexibilidade do software.</li>
                        <li>Redução de condicionais desnecessárias.</li>
                        <li>Reutilização de código.</li>
                        <li>Facilidade de extensão.</li>
                        <li>Melhor organização e manutenção.</li>
                    </ul>

                    <Alert variant="info" className="mb-0">

                        A herança é uma forma de implementar
                        polimorfismo, mas não é obrigatória.

                        Em Python e JavaScript, objetos de classes
                        sem uma superclasse comum também podem
                        disponibilizar métodos compatíveis.

                    </Alert>

                </Card.Body>

            </Card>


            {/* 2. Compreender */}

            <Card className="shadow-sm mb-4">

                <Card.Body>

                    <h3 className="titulo-principal">

                        2. Compreender

                    </h3>

                    <p>

                        Observa como o método ligar()
                        pode ser redefinido em diferentes
                        subclasses de Veiculo.

                    </p>

                    <h5>Exemplo em Python</h5>

                    <pre className="bg-dark text-light p-3 rounded">

                        <code>{`# Superclasse

class Veiculo:

    def __init__(self, marca, modelo):
        self.marca = marca
        self.modelo = modelo

    def ligar(self):
        return f"{self.marca} {self.modelo} está ligado."


# Redefinição do método ligar()

class Automovel(Veiculo):

    def ligar(self):
        return f"Motor de combustão do {self.marca} {self.modelo} ligado."


class Motociclo(Veiculo):

    def ligar(self):
        return f"Motor do motociclo {self.marca} {self.modelo} ligado."


class VeiculoEletrico(Veiculo):

    def ligar(self):
        return f"Sistema elétrico do {self.marca} {self.modelo} ativado silenciosamente."


# Criar uma lista de objetos

frota = [
    Automovel("Audi", "A3"),
    Motociclo("Honda", "VFR 750"),
    VeiculoEletrico("Tesla", "Model 3")
]


# Chamada polimórfica

for veiculo in frota:
    print(veiculo.ligar())`}</code>

                    </pre>

                    <h5>Resultado da execução</h5>

                    <pre className="bg-light border p-3 rounded">

                        <code>{`Motor de combustão do Audi A3 ligado.
Motor do motociclo Honda VFR 750 ligado.
Sistema elétrico do Tesla Model 3 ativado silenciosamente.`}</code>

                    </pre>

                    <h5 className="mt-4">

                        Exemplo equivalente em JavaScript

                    </h5>

                    <pre className="bg-dark text-light p-3 rounded">

                        <code>{`class Veiculo {

    constructor(marca, modelo) {
        this.marca = marca;
        this.modelo = modelo;
    }

    ligar() {
        return "Veículo ligado.";
    }
}

class Automovel extends Veiculo {

    ligar() {
        return "Motor de combustão ligado.";
    }
}

class Motociclo extends Veiculo {

    ligar() {
        return "Motor do motociclo ligado.";
    }
}

class VeiculoEletrico extends Veiculo {

    ligar() {
        return "Sistema elétrico ativado.";
    }
}

const frota = [
    new Automovel("Audi", "A3"),
    new Motociclo("Honda", "VFR 750"),
    new VeiculoEletrico("Tesla", "Model 3")
];

frota.forEach(veiculo => {

    console.log(veiculo.ligar());

});`}</code>

                    </pre>

                    <h5>Resultado da execução</h5>

                    <pre className="bg-light border p-3 rounded">

                        <code>{`Motor de combustão ligado.
Motor do motociclo ligado.
Sistema elétrico ativado.`}</code>

                    </pre>

                    <h5 className="mt-4">

                        Comparação entre Python e JavaScript

                    </h5>

                    <Table bordered responsive hover>

                        <thead className="table-success">

                            <tr>
                                <th>Conceito</th>
                                <th>Python</th>
                                <th>JavaScript</th>
                            </tr>

                        </thead>

                        <tbody>

                            <tr>
                                <td>Herança</td>
                                <td>class Automovel(Veiculo):</td>
                                <td>class Automovel extends Veiculo</td>
                            </tr>

                            <tr>
                                <td>Redefinição</td>
                                <td>def ligar(self):</td>
                                <td>ligar()</td>
                            </tr>

                            <tr>
                                <td>Criar objetos</td>
                                <td>Automovel(...)</td>
                                <td>new Automovel(...)</td>
                            </tr>

                            <tr>
                                <td>Coleção de objetos</td>
                                <td>Lista</td>
                                <td>Array</td>
                            </tr>

                            <tr>
                                <td>Percorrer objetos</td>
                                <td>for</td>
                                <td>forEach()</td>
                            </tr>

                            <tr>
                                <td>Chamada polimórfica</td>
                                <td>veiculo.ligar()</td>
                                <td>veiculo.ligar()</td>
                            </tr>

                        </tbody>

                    </Table>

                    <Alert variant="success" className="mb-0">

                        A estrutura de repetição não precisa
                        de conhecer a classe concreta de cada
                        veículo.

                        Basta que os objetos disponibilizem
                        o método ligar().

                    </Alert>

                </Card.Body>

            </Card>


            {/* 3. Experimentar */}

            <Card className="shadow-sm mb-4">

                <Card.Body>

                    <h3 className="titulo-principal">

                        3. Experimentar

                    </h3>

                    <p>

                        Explora uma frota constituída por
                        diferentes tipos de veículos e observa
                        o resultado da execução do mesmo método.

                    </p>

                    <Alert variant="light" className="border">

                        <h5 className="text-success">

                            Desafio prático

                        </h5>

                        <ol className="mb-0">

                            <li>
                                Executa o método ligar()
                                no automóvel.
                            </li>

                            <li>
                                Executa o mesmo método
                                no motociclo.
                            </li>

                            <li>
                                Executa o método
                                no veículo elétrico.
                            </li>

                            <li>
                                Compara as mensagens apresentadas
                                na consola de execução.
                            </li>

                            <li>
                                Reinicia o simulador.
                            </li>

                            <li>
                                Seleciona Ligar todos os veículos.
                            </li>

                            <li>
                                Observa o código da chamada
                                polimórfica.
                            </li>

                            <li>
                                Verifica os contadores
                                de veículos e chamadas.
                            </li>

                        </ol>

                    </Alert>

                    <SimuladorPolimorfismo />

                </Card.Body>

            </Card>


            {/* Aplicação à PAP */}

            <Card className="shadow-sm border-success mb-4">

                <Card.Body>

                    <h4 className="text-success">

                        <FaLaptopCode className="me-2" />

                        Aplicação à PAP

                    </h4>

                    <p>

                        O polimorfismo permite desenvolver
                        aplicações flexíveis, preparadas
                        para diferentes tipos de objetos
                        e novas funcionalidades.

                    </p>

                    <Table bordered responsive hover>

                        <thead className="table-success">

                            <tr>
                                <th>Projeto PAP</th>
                                <th>Método comum</th>
                                <th>Comportamentos específicos</th>
                            </tr>

                        </thead>

                        <tbody>

                            <tr>
                                <td>Loja online</td>
                                <td>calcularDesconto()</td>
                                <td>Descontos por categoria</td>
                            </tr>

                            <tr>
                                <td>Sistema de pagamentos</td>
                                <td>pagar()</td>
                                <td>Cartão, MB WAY, Multibanco</td>
                            </tr>

                            <tr>
                                <td>Jogo</td>
                                <td>atacar()</td>
                                <td>Guerreiro, mago, arqueiro</td>
                            </tr>

                            <tr>
                                <td>Sistema de notificações</td>
                                <td>enviar()</td>
                                <td>Email, SMS, notificação</td>
                            </tr>

                            <tr>
                                <td>Gestão de documentos</td>
                                <td>exportar()</td>
                                <td>PDF, CSV, JSON</td>
                            </tr>

                            <tr>
                                <td>Gestão de transportes</td>
                                <td>ligar()</td>
                                <td>Automóvel, motociclo, elétrico</td>
                            </tr>

                        </tbody>

                    </Table>

                    <h5 className="mt-4">

                        Exemplo: sistema de pagamentos

                    </h5>

                    <pre className="bg-dark text-light p-3 rounded">

                        <code>{`// Interface comum

pagamento.pagar(valor);


// Possíveis implementações

pagamentoCartao.pagar(valor);

pagamentoMBWay.pagar(valor);

pagamentoMultibanco.pagar(valor);`}</code>

                    </pre>

                    <p>

                        Cada modalidade pode implementar
                        o seu próprio processo de pagamento,
                        mantendo uma interface comum
                        para o restante sistema.

                    </p>

                    <Alert variant="success" className="mb-0">

                        <strong>Para refletir:</strong>{" "}

                        Existem operações no teu projeto PAP
                        que podem apresentar comportamentos
                        diferentes consoante o tipo de objeto?

                        Como poderias aplicar o polimorfismo
                        para simplificar essas operações?

                    </Alert>

                </Card.Body>

            </Card>


            {/* 4. Avaliar conhecimentos */}

            <Questionario
                titulo="4. Avaliar conhecimentos"
                perguntas={questionarioPolimorfismo}
                tema="Polimorfismo"
            />


            {/* Navegação */}

            <Button
                as={Link}
                to="/poo"
                variant="outline-success"
                className="mt-3"
            >

                <FaArrowLeft className="me-2" />

                Voltar à POO

            </Button>

        </Container>

    );
}

export default Polimorfismo;