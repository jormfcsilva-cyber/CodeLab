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
    FaSitemap,
    FaCode,
    FaRecycle,
    FaArrowLeft,
    FaLaptopCode
} from "react-icons/fa";

import { Link } from "react-router-dom";

import SimuladorHeranca from "../../components/SimuladorHeranca";

import Questionario from "../../components/Questionario";

import questionarioHeranca from "../../data/questionarioHeranca";


// Diagrama UML de herança

function DiagramaHeranca() {

    const subclasses = [
        {
            x: 10,
            nome: "Automovel",
            atributo: "+ portas : int",
            metodo: "+ abrirBagageira()"
        },
        {
            x: 260,
            nome: "Motociclo",
            atributo: "+ cilindrada : int",
            metodo: "+ verificarCilindrada()"
        },
        {
            x: 510,
            nome: "VeiculoEletrico",
            atributo: "+ bateria : number",
            metodo: "+ carregar()"
        }
    ];

    return (

        <div className="my-4 text-center">

            <h5 className="text-success mb-3">
                Diagrama de classes UML
            </h5>

            <div className="overflow-auto">

                <svg
                    viewBox="0 0 760 340"
                    role="img"
                    aria-label="Diagrama UML de herança de veículos"
                    style={{
                        width: "100%",
                        minWidth: "600px",
                        maxWidth: "850px",
                        height: "auto"
                    }}
                >

                    {/* Superclasse */}

                    <rect
                        x="260"
                        y="10"
                        width="240"
                        height="150"
                        rx="5"
                        fill="#ffffff"
                        stroke="#247650"
                        strokeWidth="2"
                    />

                    <rect
                        x="260"
                        y="10"
                        width="240"
                        height="35"
                        fill="#247650"
                    />

                    <text
                        x="380"
                        y="33"
                        textAnchor="middle"
                        fill="white"
                        fontWeight="bold"
                        fontSize="16"
                    >
                        Veiculo
                    </text>

                    <g fill="#212529" fontSize="14">

                        <text x="275" y="65">
                            + marca : string
                        </text>

                        <text x="275" y="85">
                            + modelo : string
                        </text>

                        <text x="275" y="105">
                            + ano : int
                        </text>

                        <text x="275" y="130">
                            + apresentar()
                        </text>

                        <text x="275" y="150">
                            + ligar()
                        </text>

                    </g>

                    <line
                        x1="260"
                        y1="112"
                        x2="500"
                        y2="112"
                        stroke="#247650"
                    />

                    {/* Relações de herança */}

                    <g
                        stroke="#247650"
                        strokeWidth="2"
                        fill="none"
                    >

                        <path d="M130 230 V200 H630 V230" />

                        <path d="M380 230 V178" />

                        <polygon
                            points="380,160 368,178 392,178"
                            fill="white"
                        />

                    </g>

                    {/* Subclasses */}

                    {subclasses.map(classe => (

                        <g key={classe.nome}>

                            <rect
                                x={classe.x}
                                y="230"
                                width="240"
                                height="100"
                                rx="5"
                                fill="#ffffff"
                                stroke="#247650"
                                strokeWidth="2"
                            />

                            <rect
                                x={classe.x}
                                y="230"
                                width="240"
                                height="35"
                                fill="#e4f1ea"
                            />

                            <text
                                x={classe.x + 120}
                                y="253"
                                textAnchor="middle"
                                fill="#18543e"
                                fontSize="15"
                                fontWeight="bold"
                            >
                                {classe.nome}
                            </text>

                            <text
                                x={classe.x + 15}
                                y="285"
                                fill="#212529"
                                fontSize="14"
                            >
                                {classe.atributo}
                            </text>

                            <line
                                x1={classe.x}
                                y1="295"
                                x2={classe.x + 240}
                                y2="295"
                                stroke="#247650"
                            />

                            <text
                                x={classe.x + 15}
                                y="317"
                                fill="#212529"
                                fontSize="14"
                            >
                                {classe.metodo}
                            </text>

                        </g>

                    ))}

                </svg>

            </div>

            <p className="text-muted small mt-3">

                O triângulo vazio representa a generalização
                e aponta para a superclasse.

            </p>

        </div>

    );
}


// Página Herança

function Heranca() {

    return (

        <Container className="py-4">

            {/* Cabeçalho */}

            <div className="text-center mb-4">

                <FaSitemap size={60} color="#247650" />

                <h1 className="titulo-principal mt-3">
                    Herança
                </h1>

                <p className="lead">
                    Reutilizar e especializar classes
                    na Programação Orientada a Objetos
                </p>

            </div>

            {/* 1. Aprender */}

            <Card className="shadow-sm mb-4">

                <Card.Body>

                    <h3 className="titulo-principal">
                        1. Aprender
                    </h3>

                    <p>

                        A herança é um dos pilares fundamentais
                        da Programação Orientada a Objetos.

                    </p>

                    <p>

                        Permite criar novas classes a partir de
                        classes existentes, reutilizando
                        características comuns e acrescentando
                        funcionalidades específicas.

                    </p>

                    <Row className="g-3 my-3">

                        <Col md={6}>

                            <Card className="h-100 border-success">

                                <Card.Body>

                                    <FaSitemap
                                        size={35}
                                        color="#247650"
                                        className="mb-3"
                                    />

                                    <h5 className="text-success">
                                        Superclasse
                                    </h5>

                                    <p>

                                        Também denominada classe base,
                                        reúne os atributos e métodos
                                        comuns a várias classes.

                                    </p>

                                    <strong>Exemplo: Veiculo</strong>

                                </Card.Body>

                            </Card>

                        </Col>

                        <Col md={6}>

                            <Card className="h-100 border-primary">

                                <Card.Body>

                                    <FaCode
                                        size={35}
                                        className="text-primary mb-3"
                                    />

                                    <h5 className="text-primary">
                                        Subclasse
                                    </h5>

                                    <p>

                                        Classe derivada que herda
                                        características da superclasse
                                        e acrescenta funcionalidades
                                        específicas.

                                    </p>

                                    <strong>Exemplo: Automovel</strong>

                                </Card.Body>

                            </Card>

                        </Col>

                    </Row>

                    <DiagramaHeranca />

                    <Alert variant="success">

                        <strong>Relação «é um»:</strong>{" "}

                        Um automóvel é um veículo.
                        Um motociclo é um veículo.

                        A herança representa uma relação
                        de especialização entre classes.

                    </Alert>

                    <h5 className="mt-4">

                        <FaRecycle className="me-2 text-success" />

                        Vantagens da herança

                    </h5>

                    <ul>
                        <li>Reutilização de código.</li>
                        <li>Redução da duplicação de código.</li>
                        <li>Organização hierárquica das classes.</li>
                        <li>Especialização de funcionalidades.</li>
                        <li>Facilidade de manutenção e extensão.</li>
                    </ul>

                    <h5 className="mt-4">
                        Herança em Python e JavaScript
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
                                <td>Superclasse</td>
                                <td>class Veiculo:</td>
                                <td>class Veiculo</td>
                            </tr>

                            <tr>
                                <td>Subclasse</td>
                                <td>class Automovel(Veiculo):</td>
                                <td>class Automovel extends Veiculo</td>
                            </tr>

                            <tr>
                                <td>Construtor</td>
                                <td>__init__()</td>
                                <td>constructor()</td>
                            </tr>

                            <tr>
                                <td>Construtor da superclasse</td>
                                <td>super().__init__()</td>
                                <td>super()</td>
                            </tr>

                            <tr>
                                <td>Verificar o tipo do objeto</td>
                                <td>isinstance()</td>
                                <td>instanceof</td>
                            </tr>

                        </tbody>

                    </Table>

                </Card.Body>

            </Card>

            {/* 2. Compreender */}

            <Card className="shadow-sm mb-4">

                <Card.Body>

                    <h3 className="titulo-principal">
                        2. Compreender
                    </h3>

                    <p>

                        Observa como diferentes classes podem
                        reutilizar os atributos e métodos
                        definidos na classe Veiculo.

                    </p>

                    <pre className="bg-dark text-light p-3 rounded">

                        <code>{`# Superclasse

class Veiculo:

    def __init__(self, marca, modelo, ano):
        self.marca = marca
        self.modelo = modelo
        self.ano = ano

    def apresentar(self):
        return f"{self.marca} {self.modelo} ({self.ano})"

    def ligar(self):
        return f"{self.marca} {self.modelo} está ligado."


# Subclasse Automovel

class Automovel(Veiculo):

    def __init__(self, marca, modelo, ano, portas):

        super().__init__(marca, modelo, ano)

        self.portas = portas

    def abrirBagageira(self):
        return "Bagageira aberta."


# Subclasse Motociclo

class Motociclo(Veiculo):

    def __init__(self, marca, modelo, ano, cilindrada):

        super().__init__(marca, modelo, ano)

        self.cilindrada = cilindrada

    def verificarCilindrada(self):
        return f"Cilindrada: {self.cilindrada} cm³."


# Subclasse VeiculoEletrico

class VeiculoEletrico(Veiculo):

    def __init__(self, marca, modelo, ano, bateria):

        super().__init__(marca, modelo, ano)

        self.bateria = bateria

    def carregar(self):
        self.bateria = 100
        return "Carregamento concluído: 100%."


# Criar objetos

carro = Automovel("Audi", "A3", 2018, 5)

mota = Motociclo("Honda", "VFR 750", 1997, 750)

eletrico = VeiculoEletrico("Tesla", "Model 3", 2019, 80)


# Métodos herdados

print(carro.apresentar())
print(mota.apresentar())
print(eletrico.apresentar())


# Métodos específicos

print(carro.abrirBagageira())
print(mota.verificarCilindrada())
print(eletrico.carregar())


# Verificar a relação de herança

print(isinstance(carro, Veiculo))
print(isinstance(carro, Automovel))
print(isinstance(carro, Motociclo))`}</code>

                    </pre>

                    <h5>Resultado da execução</h5>

                    <pre className="bg-light border p-3 rounded">

                        <code>{`Audi A3 (2018)
Honda VFR 750 (1997)
Tesla Model 3 (2019)
Bagageira aberta.
Cilindrada: 750 cm³.
Carregamento concluído: 100%.
True
True
False`}</code>

                    </pre>

                    <Alert variant="info">

                        <strong>O papel de super():</strong>{" "}

                        Permite invocar métodos da superclasse,
                        nomeadamente o seu construtor, evitando
                        repetir a inicialização dos atributos comuns.

                    </Alert>

                    <Alert variant="success" className="mb-0">

                        Não foi necessário voltar a implementar
                        os métodos apresentar() e ligar()
                        em cada subclasse.

                        Este é um exemplo de reutilização de código.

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

                        Explora as diferentes subclasses e observa
                        quais os atributos e métodos herdados
                        e quais os específicos de cada classe.

                    </p>

                    <Alert variant="light" className="border">

                        <h5 className="text-success">
                            Desafio prático
                        </h5>

                        <ol className="mb-0">

                            <li>
                                Seleciona a classe Automovel.
                            </li>

                            <li>
                                Identifica os atributos herdados.
                            </li>

                            <li>
                                Executa os métodos apresentar()
                                e ligar().
                            </li>

                            <li>
                                Executa abrirBagageira().
                            </li>

                            <li>
                                Seleciona Motociclo e verifica
                                a cilindrada.
                            </li>

                            <li>
                                Seleciona VeiculoEletrico
                                e observa a carga da bateria.
                            </li>

                            <li>
                                Executa carregar() e verifica
                                a alteração do estado do objeto.
                            </li>

                            <li>
                                Analisa os resultados do operador
                                instanceof.
                            </li>

                        </ol>

                    </Alert>

                    <SimuladorHeranca />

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

                        A herança pode ajudar a organizar
                        as classes de um projeto de software,
                        evitando a repetição de atributos
                        e métodos comuns.

                    </p>

                    <Table bordered responsive hover>

                        <thead className="table-success">

                            <tr>
                                <th>Projeto PAP</th>
                                <th>Superclasse</th>
                                <th>Subclasses</th>
                                <th>Atributos comuns</th>
                            </tr>

                        </thead>

                        <tbody>

                            <tr>
                                <td>Loja online</td>
                                <td>Produto</td>
                                <td>Roupa, Eletronica, Livro</td>
                                <td>nome, preco, stock</td>
                            </tr>

                            <tr>
                                <td>Gestão escolar</td>
                                <td>Pessoa</td>
                                <td>Aluno, Professor</td>
                                <td>nome, email</td>
                            </tr>

                            <tr>
                                <td>Jogo</td>
                                <td>Personagem</td>
                                <td>Guerreiro, Mago, Arqueiro</td>
                                <td>nome, vida, energia</td>
                            </tr>

                            <tr>
                                <td>Gestão de biblioteca</td>
                                <td>Publicacao</td>
                                <td>Livro, Revista</td>
                                <td>titulo, ano</td>
                            </tr>

                            <tr>
                                <td>Gestão de transportes</td>
                                <td>Veiculo</td>
                                <td>Automovel, Motociclo</td>
                                <td>marca, modelo, ano</td>
                            </tr>

                        </tbody>

                    </Table>

                    <Alert variant="warning">

                        A herança deve ser utilizada quando
                        existe uma verdadeira relação de
                        especialização entre classes.

                        Nem todas as relações entre objetos
                        devem ser representadas através de herança.

                    </Alert>

                    <Alert variant="success" className="mb-0">

                        <strong>Para refletir:</strong>{" "}

                        Existem classes no teu projeto PAP
                        que possuem atributos ou métodos comuns?

                        Poderias criar uma superclasse
                        para reutilizar essas características?

                    </Alert>

                </Card.Body>

            </Card>

            {/* 4. Avaliar conhecimentos */}

            <Questionario
                titulo="4. Avaliar conhecimentos"
                perguntas={questionarioHeranca}
                tema="Herança"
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

export default Heranca;