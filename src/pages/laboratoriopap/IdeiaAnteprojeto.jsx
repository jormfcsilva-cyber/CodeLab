import {
    Container,
    Card,
    Alert,
    Table,
    Row,
    Col,
    Button
} from "react-bootstrap";

import {
    FaLightbulb,
    FaBullseye,
    FaUsers,
    FaCode,
    FaClipboardCheck,
    FaGraduationCap,
    FaArrowLeft,
    FaCheckCircle
} from "react-icons/fa";

import { Link } from "react-router-dom";

import SimuladorAnteprojeto from
    "../../components/SimuladorAnteprojeto";

import Questionario from
    "../../components/Questionario";

import questionarioIdeiaAnteprojeto from
    "../../data/questionarioIdeiaAnteprojeto";


// Etapas de preparação

const etapas = [
    {
        titulo: "Identificar um problema",
        descricao:
            "Observar uma necessidade que possa ser resolvida através de uma aplicação informática.",
        icone: FaLightbulb
    },
    {
        titulo: "Definir objetivos",
        descricao:
            "Estabelecer os resultados que se pretende alcançar.",
        icone: FaBullseye
    },
    {
        titulo: "Identificar utilizadores",
        descricao:
            "Compreender quem irá utilizar a aplicação e quais são as suas necessidades.",
        icone: FaUsers
    },
    {
        titulo: "Selecionar tecnologias",
        descricao:
            "Escolher linguagens, frameworks, ferramentas e sistemas de gestão de bases de dados.",
        icone: FaCode
    },
    {
        titulo: "Avaliar a viabilidade",
        descricao:
            "Analisar os recursos, o tempo disponível e os riscos associados ao desenvolvimento.",
        icone: FaClipboardCheck
    }
];


// Exemplos de projetos

const exemplos = [
    {
        projeto: "Loja online",
        problema: "Gestão de produtos e encomendas",
        tecnologias: "React, Express e MySQL",
        mvp: "Catálogo, CRUD e encomendas"
    },
    {
        projeto: "Gestão de biblioteca",
        problema: "Controlo de livros e empréstimos",
        tecnologias: "PHP e MariaDB",
        mvp: "Registo de livros e empréstimos"
    },
    {
        projeto: "Gestão de oficina",
        problema: "Organização das reparações",
        tecnologias: "C# e MySQL",
        mvp: "Registo de veículos e intervenções"
    },
    {
        projeto: "Gestão de despesas",
        problema: "Controlo de despesas pessoais",
        tecnologias: "Python e SQLite",
        mvp: "Registo e consulta de despesas"
    },
    {
        projeto: "Gestão de reservas",
        problema: "Organização de horários e recursos",
        tecnologias: "Java e MySQL",
        mvp: "Consulta e criação de reservas"
    }
];


// Componente principal

function IdeiaAnteprojeto() {

    return (

        <Container className="py-4">

            {/* Cabeçalho */}

            <div className="text-center mb-4">

                <FaLightbulb
                    size={60}
                    color="#247650"
                />

                <h1 className="titulo-principal mt-3">
                    Ideia e anteprojeto
                </h1>

                <p className="lead">
                    Da identificação do problema
                    à definição de um projeto viável
                </p>

            </div>


            {/* 1. APRENDER */}

            <Card className="shadow-sm mb-4">

                <Card.Body>

                    <h2 className="text-success mb-4">
                        1. Aprender
                    </h2>

                    <h4>O que é a PAP?</h4>

                    <p>

                        A Prova de Aptidão Profissional
                        permite demonstrar as competências
                        adquiridas ao longo do curso,
                        através da conceção, desenvolvimento,
                        documentação e apresentação de
                        um projeto.

                    </p>

                    <h4>O que é um anteprojeto?</h4>

                    <p>

                        O anteprojeto constitui uma proposta
                        inicial de trabalho. Permite apresentar
                        a ideia, justificar a sua importância,
                        definir objetivos, selecionar tecnologias
                        e avaliar a possibilidade de concretização.

                    </p>

                    <Alert variant="success">

                        Um bom projeto não começa
                        necessariamente com código.
                        Começa com a compreensão de
                        um problema.

                    </Alert>


                    {/* Etapas */}

                    <h4 className="mt-4 mb-3">
                        Da ideia ao anteprojeto
                    </h4>

                    {etapas.map((item, indice) => {

                        const Icone = item.icone;

                        return (

                            <Card
                                key={item.titulo}
                                className="mb-3"
                            >

                                <Card.Body>

                                    <Row className="align-items-center">

                                        <Col xs="auto">

                                            <Icone
                                                size={32}
                                                color="#247650"
                                            />

                                        </Col>

                                        <Col>

                                            <h5 className="text-success">

                                                {indice + 1}.{" "}
                                                {item.titulo}

                                            </h5>

                                            <p className="mb-0">

                                                {item.descricao}

                                            </p>

                                        </Col>

                                    </Row>

                                </Card.Body>

                            </Card>

                        );
                    })}


                    {/* Objetivos */}

                    <h4 className="mt-4">
                        Objetivos gerais e específicos
                    </h4>

                    <Table bordered striped responsive>

                        <thead className="table-success">
                            <tr>
                                <th>Tipo</th>
                                <th>Descrição</th>
                                <th>Exemplo</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td>Objetivo geral</td>
                                <td>
                                    Finalidade principal do projeto
                                </td>
                                <td>
                                    Desenvolver uma aplicação
                                    de gestão de uma loja online
                                </td>
                            </tr>
                            <tr>
                                <td>Objetivo específico</td>
                                <td>
                                    Resultado concreto a alcançar
                                </td>
                                <td>
                                    Implementar a pesquisa
                                    e o registo de produtos
                                </td>
                            </tr>
                        </tbody>

                    </Table>


                    {/* Viabilidade */}

                    <h4 className="mt-4">
                        Análise de viabilidade
                    </h4>

                    <Table bordered striped responsive>

                        <thead className="table-success">
                            <tr>
                                <th>Dimensão</th>
                                <th>Questão a considerar</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td>Técnica</td>
                                <td>
                                    Possuo os conhecimentos
                                    necessários?
                                </td>
                            </tr>
                            <tr>
                                <td>Temporal</td>
                                <td>
                                    Consigo concluir o projeto
                                    dentro do prazo?
                                </td>
                            </tr>
                            <tr>
                                <td>Económica</td>
                                <td>
                                    Existem custos associados?
                                </td>
                            </tr>
                            <tr>
                                <td>Operacional</td>
                                <td>
                                    A aplicação responde às
                                    necessidades dos utilizadores?
                                </td>
                            </tr>
                            <tr>
                                <td>Legal e ética</td>
                                <td>
                                    São respeitadas a privacidade,
                                    as licenças e os direitos
                                    de autor?
                                </td>
                            </tr>
                        </tbody>

                    </Table>


                    {/* MVP */}

                    <h4 className="mt-4">
                        MVP — Minimum Viable Product
                    </h4>

                    <p>

                        O produto mínimo viável corresponde
                        à versão mais simples da aplicação
                        que permite concretizar e testar
                        a sua finalidade principal.

                    </p>

                    <Row className="g-3">

                        <Col md={6}>

                            <Card className="border-success h-100">

                                <Card.Body>

                                    <h5 className="text-success">

                                        MVP — Essencial

                                    </h5>

                                    <ul className="mb-0">
                                        <li>Catálogo de produtos</li>
                                        <li>Operações CRUD</li>
                                        <li>Registo de encomendas</li>
                                        <li>Persistência dos dados</li>
                                    </ul>

                                </Card.Body>

                            </Card>

                        </Col>

                        <Col md={6}>

                            <Card className="h-100">

                                <Card.Body>

                                    <h5>

                                        Evolução futura

                                    </h5>

                                    <ul className="mb-0">
                                        <li>Recomendações por IA</li>
                                        <li>Pagamentos online</li>
                                        <li>Notificações automáticas</li>
                                        <li>Estatísticas avançadas</li>
                                    </ul>

                                </Card.Body>

                            </Card>

                        </Col>

                    </Row>

                    <Alert variant="info" className="mt-3 mb-0">

                        Começa pelas funcionalidades
                        essenciais. Acrescenta funcionalidades
                        avançadas quando a versão principal
                        estiver implementada e testada.

                    </Alert>

                </Card.Body>

            </Card>


            {/* 2. COMPREENDER */}

            <Card className="shadow-sm mb-4">

                <Card.Body>

                    <h2 className="text-success mb-4">
                        2. Compreender
                    </h2>

                    <h4>
                        Exemplos de ideias para projetos
                    </h4>

                    <Table bordered striped responsive>

                        <thead className="table-success">
                            <tr>
                                <th>Projeto</th>
                                <th>Problema</th>
                                <th>Tecnologias</th>
                                <th>MVP</th>
                            </tr>
                        </thead>

                        <tbody>

                            {exemplos.map(item => (

                                <tr key={item.projeto}>
                                    <td>
                                        <strong>{item.projeto}</strong>
                                    </td>
                                    <td>{item.problema}</td>
                                    <td>{item.tecnologias}</td>
                                    <td>{item.mvp}</td>
                                </tr>

                            ))}

                        </tbody>

                    </Table>

                    <h4 className="mt-4">
                        Identificação e gestão de riscos
                    </h4>

                    <Table bordered striped responsive>

                        <thead className="table-success">
                            <tr>
                                <th>Risco</th>
                                <th>Medida preventiva</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td>
                                    Projeto demasiado ambicioso
                                </td>
                                <td>
                                    Definir um MVP e estabelecer
                                    prioridades
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    Tecnologia desconhecida
                                </td>
                                <td>
                                    Realizar pequenos exercícios
                                    e criar um protótipo
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    Perda de código
                                </td>
                                <td>
                                    Utilizar Git, GitHub e
                                    cópias de segurança
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    Atrasos no desenvolvimento
                                </td>
                                <td>
                                    Elaborar um Gantt e
                                    acompanhar o progresso
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    Dificuldades de integração
                                </td>
                                <td>
                                    Testar as funcionalidades
                                    progressivamente
                                </td>
                            </tr>
                        </tbody>

                    </Table>

                    <Alert variant="warning" className="mb-0">

                        A escolha de uma tecnologia avançada
                        não garante a qualidade do projeto.
                        A aplicação deve ser funcional,
                        adequada aos objetivos e compreendida
                        pelo seu autor.

                    </Alert>

                </Card.Body>

            </Card>


            {/* 3. EXPERIMENTAR */}

            <Card className="shadow-sm mb-4">

                <Card.Body>

                    <h2 className="text-success">
                        3. Experimentar
                    </h2>

                    <p>

                        Utiliza o CodeLab Project Builder
                        para preparar o teu anteprojeto.

                    </p>

                    <ol className="mb-0">

                        <li>
                            Carrega o exemplo CodeLab Shop.
                        </li>

                        <li>
                            Analisa as quatro secções.
                        </li>

                        <li>
                            Exporta o exemplo em TXT e JSON.
                        </li>

                        <li>
                            Reinicia o formulário.
                        </li>

                        <li>
                            Preenche os dados do teu projeto.
                        </li>

                        <li>
                            Guarda e exporta o anteprojeto.
                        </li>

                    </ol>

                </Card.Body>

            </Card>

            <SimuladorAnteprojeto />


            {/* APLICAÇÃO À PAP */}

            <Card className="shadow-sm mb-4">

                <Card.Body>

                    <h2 className="text-success mb-4">

                        <FaGraduationCap /> Aplicação à PAP

                    </h2>

                    <h4>
                        Antes de iniciar o desenvolvimento
                    </h4>

                    {[
                        "Identifiquei o problema que pretendo resolver.",
                        "Defini o público-alvo da aplicação.",
                        "Estabeleci objetivos gerais e específicos.",
                        "Identifiquei as funcionalidades essenciais.",
                        "Selecionei tecnologias adequadas.",
                        "Avaliei os recursos e o tempo disponível.",
                        "Identifiquei riscos e possíveis soluções.",
                        "Defini o produto mínimo viável.",
                        "Apresentei a proposta ao professor orientador."
                    ].map(item => (

                        <div
                            key={item}
                            className="mb-3"
                        >

                            <FaCheckCircle
                                className="text-success me-2"
                            />

                            {item}

                        </div>

                    ))}

                    <Alert variant="info">

                        O anteprojeto pode evoluir ao longo
                        do desenvolvimento. As alterações
                        relevantes devem ser justificadas
                        e articuladas com o professor orientador.

                    </Alert>

                    <Alert variant="warning" className="mb-0">

                        O documento produzido pelo Project
                        Builder é um instrumento de trabalho.
                        A entrega oficial deve respeitar
                        o modelo, os critérios e os prazos
                        definidos pela escola.

                    </Alert>

                </Card.Body>

            </Card>


            {/* 4. AVALIAR CONHECIMENTOS */}

            <Questionario
                titulo="4. Avaliar conhecimentos"
                perguntas={questionarioIdeiaAnteprojeto}
                tema="Ideia e anteprojeto"
            />


            {/* Navegação */}

            <Button
                as={Link}
                to="/laboratorio-pap"
                variant="outline-success"
                className="mt-3"
            >

                <FaArrowLeft className="me-2" />

                Voltar ao Laboratório PAP

            </Button>

        </Container>
    );
}

export default IdeiaAnteprojeto;