import { useState } from "react";

import {
    Container,
    Card,
    Row,
    Col,
    Alert,
    Table,
    Button,
    Form
} from "react-bootstrap";

import {
    FaLayerGroup,
    FaLaptopCode,
    FaServer,
    FaDatabase,
    FaGlobe,
    FaArrowDown,
    FaArrowLeft,
    FaCode,
    FaClipboardList,
    FaGraduationCap,
    FaCheckCircle,
    FaCopy
} from "react-icons/fa";

import { Link } from "react-router-dom";

import SimuladorFullStack from
    "../../components/SimuladorFullStack";

import Questionario from
    "../../components/Questionario";

import questionarioFullStack from
    "../../data/questionarioFullStack";

import {
    exemplosFullStack,
    fasesProjetoFullStack
} from "../../data/exemplosFullStack";


// Camadas da aplicação

const camadas = [
    {
        titulo: "Frontend",
        tecnologia: "React JS",
        icone: FaLaptopCode,
        descricao:
            "Interface gráfica, componentes, formulários e interação com o utilizador."
    },
    {
        titulo: "Backend",
        tecnologia: "Node.js + Express",
        icone: FaServer,
        descricao:
            "REST API, validação, regras de negócio, segurança e tratamento de erros."
    },
    {
        titulo: "Base de dados",
        tecnologia: "MySQL / MariaDB",
        icone: FaDatabase,
        descricao:
            "Armazenamento, consultas SQL, integridade e persistência dos dados."
    }
];


// Tecnologias alternativas

const tecnologiasBackend = [
    {
        linguagem: "JavaScript",
        tecnologia: "Node.js + Express",
        acesso: "mysql2"
    },
    {
        linguagem: "Python",
        tecnologia: "Flask / FastAPI / Django",
        acesso: "mysql-connector-python / ORM"
    },
    {
        linguagem: "PHP",
        tecnologia: "PHP / Laravel",
        acesso: "PDO / Eloquent"
    },
    {
        linguagem: "C#",
        tecnologia: "ASP.NET Core",
        acesso: "MySqlConnector / Entity Framework"
    },
    {
        linguagem: "Java",
        tecnologia: "Spring Boot",
        acesso: "JDBC / JPA"
    }
];


// Checklist de orientação para a PAP

const requisitosPAP = [
    "Defini os objetivos e funcionalidades da aplicação.",
    "Identifiquei os utilizadores e respetivas permissões.",
    "Escolhi as tecnologias do frontend e backend.",
    "Organizei a estrutura de pastas do projeto.",
    "Elaborei o modelo ER e o modelo relacional.",
    "Criei o script SQL da base de dados.",
    "Identifiquei os endpoints necessários.",
    "Implementei as operações CRUD.",
    "Validei os dados no frontend e backend.",
    "Protegi as credenciais e os acessos.",
    "Implementei o tratamento de erros e os logs.",
    "Testei a comunicação entre todas as camadas.",
    "Preparei a documentação e o README.",
    "Defini uma estratégia de publicação e manutenção."
];


// Componente principal

function AplicacaoFullStack() {

    const [exemplo, setExemplo] = useState(0);

    const [copiado, setCopiado] = useState("");

    const [checklist, setChecklist] = useState(
        requisitosPAP.map(() => false)
    );

    const exemploAtual = exemplosFullStack[exemplo];

    const totalConcluido = checklist.filter(Boolean).length;

    const progresso = Math.round(
        totalConcluido / requisitosPAP.length * 100
    );


    // Copiar exemplo de código

    async function copiarCodigo() {
        try {
            await navigator.clipboard.writeText(
                exemploAtual.codigo
            );

            setCopiado("Código copiado!");

        } catch {
            setCopiado(
                "Seleciona o código e utiliza Ctrl+C."
            );
        }
    }


    // Selecionar exemplo

    function selecionarExemplo(indice) {
        setExemplo(indice);
        setCopiado("");
    }


    // Atualizar checklist

    function alterarChecklist(indice) {
        setChecklist(anterior =>
            anterior.map((valor, i) =>
                i === indice ? !valor : valor
            )
        );
    }


    return (
        <Container className="py-4">

            {/* Cabeçalho */}

            <div className="text-center mb-4">

                <FaLayerGroup
                    size={60}
                    color="#247650"
                />

                <h1 className="titulo-principal mt-3">
                    Aplicação Full Stack
                </h1>

                <p className="lead">
                    Da interface gráfica à base de dados
                </p>

            </div>


            {/* 1. APRENDER */}

            <Card className="shadow-sm mb-4">
                <Card.Body>

                    <h2 className="text-success mb-4">
                        1. Aprender
                    </h2>

                    <h4>
                        O que é uma aplicação Full Stack?
                    </h4>

                    <p>
                        Uma aplicação Full Stack integra
                        as diferentes camadas necessárias
                        ao funcionamento de um sistema,
                        desde a interface utilizada pelo
                        utilizador até à lógica de negócio
                        e ao armazenamento dos dados.
                    </p>

                    <Alert variant="success">
                        O desenvolvimento Full Stack
                        permite compreender e implementar
                        uma aplicação de forma integrada.
                    </Alert>


                    {/* Arquitetura */}

                    <h4 className="mt-4 mb-3">
                        Arquitetura da aplicação
                    </h4>

                    {camadas.map((camada, indice) => {

                        const Icone = camada.icone;

                        return (
                            <div key={camada.titulo}>

                                {indice > 0 && (
                                    <div className="text-center py-3">

                                        <FaArrowDown
                                            size={24}
                                            color="#247650"
                                        />

                                        <div className="text-muted">
                                            {indice === 1
                                                ? "HTTP / JSON"
                                                : "SQL / Resultados"}
                                        </div>

                                    </div>
                                )}

                                <Card className="border-success">
                                    <Card.Body className="text-center">

                                        <Icone
                                            size={40}
                                            color="#247650"
                                        />

                                        <h4 className="text-success mt-3">
                                            {camada.titulo}
                                        </h4>

                                        <h5>
                                            {camada.tecnologia}
                                        </h5>

                                        <p className="mb-0">
                                            {camada.descricao}
                                        </p>

                                    </Card.Body>
                                </Card>

                            </div>
                        );
                    })}


                    {/* Comunicação */}

                    <h4 className="mt-4">
                        <FaGlobe /> Comunicação entre camadas
                    </h4>

                    <ol>
                        <li>
                            O utilizador interage com
                            a interface gráfica.
                        </li>
                        <li>
                            O frontend envia um pedido HTTP.
                        </li>
                        <li>
                            O backend recebe e valida o pedido.
                        </li>
                        <li>
                            A camada de acesso a dados
                            comunica com o SGBD.
                        </li>
                        <li>
                            O backend devolve uma resposta HTTP.
                        </li>
                        <li>
                            O frontend atualiza a interface.
                        </li>
                    </ol>


                    {/* CRUD */}

                    <h4 className="mt-4">
                        Operações CRUD e REST API
                    </h4>

                    <Table bordered striped responsive>

                        <thead className="table-success">
                            <tr>
                                <th>CRUD</th>
                                <th>HTTP</th>
                                <th>SQL</th>
                                <th>Resposta</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td>Create</td>
                                <td>POST</td>
                                <td>INSERT</td>
                                <td>201 Created</td>
                            </tr>
                            <tr>
                                <td>Read</td>
                                <td>GET</td>
                                <td>SELECT</td>
                                <td>200 OK</td>
                            </tr>
                            <tr>
                                <td>Update</td>
                                <td>PUT</td>
                                <td>UPDATE</td>
                                <td>200 OK</td>
                            </tr>
                            <tr>
                                <td>Delete</td>
                                <td>DELETE</td>
                                <td>DELETE</td>
                                <td>204 No Content</td>
                            </tr>
                        </tbody>

                    </Table>


                    {/* Conceitos */}

                    <h4 className="mt-4">
                        Conceitos fundamentais
                    </h4>

                    <Table bordered striped responsive>

                        <thead className="table-success">
                            <tr>
                                <th>Conceito</th>
                                <th>Finalidade</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td>API</td>
                                <td>
                                    Interface de comunicação
                                    entre sistemas.
                                </td>
                            </tr>
                            <tr>
                                <td>Endpoint</td>
                                <td>
                                    Endereço de acesso a um
                                    recurso ou funcionalidade.
                                </td>
                            </tr>
                            <tr>
                                <td>JSON</td>
                                <td>
                                    Formato de representação
                                    e troca de dados.
                                </td>
                            </tr>
                            <tr>
                                <td>Middleware</td>
                                <td>
                                    Função que participa no
                                    processamento de pedidos.
                                </td>
                            </tr>
                            <tr>
                                <td>CORS</td>
                                <td>
                                    Mecanismo que permite ao
                                    servidor indicar as origens
                                    autorizadas pelo navegador.
                                </td>
                            </tr>
                            <tr>
                                <td>Connection Pool</td>
                                <td>
                                    Conjunto reutilizável de
                                    ligações à base de dados.
                                </td>
                            </tr>
                            <tr>
                                <td>Variáveis de ambiente</td>
                                <td>
                                    Configuração externa
                                    ao código da aplicação.
                                </td>
                            </tr>
                            <tr>
                                <td>Deployment</td>
                                <td>
                                    Disponibilização da aplicação
                                    num ambiente de execução.
                                </td>
                            </tr>
                        </tbody>

                    </Table>

                    <Alert variant="warning">
                        CORS não substitui a autenticação
                        nem a autorização. As permissões
                        devem ser verificadas no backend.
                    </Alert>


                    {/* Tecnologias alternativas */}

                    <h4 className="mt-4">
                        Diferentes tecnologias Full Stack
                    </h4>

                    <p>
                        React e Express constituem apenas
                        uma das possíveis combinações de
                        tecnologias. Cada projeto deve
                        selecionar as ferramentas mais
                        adequadas aos seus requisitos.
                    </p>

                    <Table bordered striped responsive>

                        <thead className="table-success">
                            <tr>
                                <th>Linguagem</th>
                                <th>Backend</th>
                                <th>Acesso a dados</th>
                            </tr>
                        </thead>

                        <tbody>

                            {tecnologiasBackend.map(item => (
                                <tr key={item.linguagem}>
                                    <td>{item.linguagem}</td>
                                    <td>{item.tecnologia}</td>
                                    <td>{item.acesso}</td>
                                </tr>
                            ))}

                        </tbody>

                    </Table>

                    <Alert variant="info" className="mb-0">
                        Os princípios de arquitetura,
                        segurança e organização são
                        aplicáveis independentemente
                        da linguagem selecionada.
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
                        <FaCode /> Projeto Full Stack real
                    </h4>

                    <p>
                        O exemplo seguinte demonstra
                        a implementação de uma aplicação
                        CRUD utilizando React, Express
                        e MySQL.
                    </p>

                    <Alert variant="info">
                        Este projeto destina-se à execução
                        local num computador com Node.js,
                        MySQL ou MariaDB. Os exemplos
                        não são executados diretamente
                        pelo CodeLab.
                    </Alert>

                    <Card className="bg-light">
                        <Card.Body>

                            <h5 className="text-success">
                                CodeLab Shop — Projeto Full Stack
                            </h5>

                            <Row className="g-3">

                                <Col lg={4}>

                                    <div className="d-grid gap-2">

                                        {exemplosFullStack.map(
                                            (item, indice) => (
                                                <Button
                                                    key={item.titulo}
                                                    variant={
                                                        exemplo === indice
                                                            ? "success"
                                                            : "outline-success"
                                                    }
                                                    className="text-start"
                                                    onClick={() =>
                                                        selecionarExemplo(
                                                            indice
                                                        )
                                                    }
                                                >
                                                    {item.titulo}
                                                </Button>
                                            )
                                        )}

                                    </div>

                                </Col>

                                <Col lg={8}>

                                    <h5>
                                        {exemploAtual.titulo}
                                    </h5>

                                    <p>
                                        {exemploAtual.descricao}
                                    </p>

                                    <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">

                                        <code>
                                            {exemploAtual.ficheiro}
                                        </code>

                                        <Button
                                            size="sm"
                                            variant="outline-success"
                                            onClick={copiarCodigo}
                                        >
                                            <FaCopy /> Copiar código
                                        </Button>

                                    </div>

                                    <pre
                                        className="bg-dark text-light p-3 rounded"
                                        style={{
                                            maxHeight: "600px",
                                            overflow: "auto"
                                        }}
                                    >
                                        <code>
                                            {exemploAtual.codigo}
                                        </code>
                                    </pre>

                                    {copiado && (
                                        <p
                                            role="status"
                                            className="text-success"
                                        >
                                            {copiado}
                                        </p>
                                    )}

                                    <div className="d-flex justify-content-between gap-2">

                                        <Button
                                            variant="outline-success"
                                            disabled={exemplo === 0}
                                            onClick={() =>
                                                selecionarExemplo(
                                                    exemplo - 1
                                                )
                                            }
                                        >
                                            Anterior
                                        </Button>

                                        <Button
                                            variant="success"
                                            disabled={
                                                exemplo ===
                                                exemplosFullStack.length - 1
                                            }
                                            onClick={() =>
                                                selecionarExemplo(
                                                    exemplo + 1
                                                )
                                            }
                                        >
                                            Seguinte
                                        </Button>

                                    </div>

                                </Col>

                            </Row>

                        </Card.Body>
                    </Card>

                    <Alert variant="warning" className="mt-3 mb-0">

                        <strong>Antes de executar:</strong>

                        <ul className="mb-0 mt-2">
                            <li>
                                Criar a base de dados e
                                executar o script SQL uma vez.
                            </li>
                            <li>
                                Criar um utilizador MySQL
                                com permissões limitadas.
                            </li>
                            <li>
                                Configurar os ficheiros .env.
                            </li>
                            <li>
                                Confirmar as portas dos serviços.
                            </li>
                            <li>
                                Executar o frontend e o backend
                                em terminais diferentes.
                            </li>
                            <li>
                                Implementar autenticação e
                                autorização antes de uma
                                publicação em produção.
                            </li>
                        </ul>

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
                        Utiliza o Full Stack Lab para
                        acompanhar o percurso de cada
                        operação através das diferentes
                        camadas da aplicação.
                    </p>

                    <ol className="mb-0">
                        <li>
                            Consulta os produtos existentes.
                        </li>
                        <li>
                            Cria um novo produto.
                        </li>
                        <li>
                            Atualiza os seus dados.
                        </li>
                        <li>
                            Elimina o produto criado.
                        </li>
                        <li>
                            Experimenta introduzir dados inválidos.
                        </li>
                        <li>
                            Analisa os pedidos, o SQL,
                            as respostas JSON e o histórico.
                        </li>
                    </ol>

                </Card.Body>
            </Card>

            <SimuladorFullStack />


            {/* APLICAÇÃO À PAP */}

            <Card className="shadow-sm mb-4">
                <Card.Body>

                    <h2 className="text-success mb-4">
                        <FaGraduationCap /> Aplicação à PAP
                    </h2>

                    <h4>
                        Guião de desenvolvimento de
                        uma aplicação Full Stack
                    </h4>

                    <p>
                        O desenvolvimento de uma PAP
                        deve ser organizado por etapas,
                        permitindo implementar, testar
                        e documentar progressivamente
                        as funcionalidades do projeto.
                    </p>

                    <Table bordered striped responsive>

                        <thead className="table-success">
                            <tr>
                                <th>Fase</th>
                                <th>Objetivo</th>
                                <th>Evidências</th>
                            </tr>
                        </thead>

                        <tbody>

                            {fasesProjetoFullStack.map(item => (
                                <tr key={item.fase}>
                                    <td>
                                        <strong>{item.fase}</strong>
                                    </td>
                                    <td>{item.objetivo}</td>
                                    <td>{item.evidencias}</td>
                                </tr>
                            ))}

                        </tbody>

                    </Table>


                    {/* Exemplos de PAP */}

                    <h4 className="mt-4">
                        Exemplos de aplicação
                    </h4>

                    <Table bordered striped responsive>

                        <thead className="table-success">
                            <tr>
                                <th>Projeto</th>
                                <th>Frontend</th>
                                <th>Backend</th>
                                <th>Dados</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td>Loja online</td>
                                <td>Catálogo e carrinho</td>
                                <td>Gestão de encomendas</td>
                                <td>Produtos e clientes</td>
                            </tr>
                            <tr>
                                <td>Biblioteca</td>
                                <td>Pesquisa de livros</td>
                                <td>Gestão de empréstimos</td>
                                <td>Livros e leitores</td>
                            </tr>
                            <tr>
                                <td>Gestão de reservas</td>
                                <td>Calendário</td>
                                <td>Disponibilidade</td>
                                <td>Reservas e recursos</td>
                            </tr>
                            <tr>
                                <td>Plataforma educativa</td>
                                <td>Conteúdos e exercícios</td>
                                <td>Avaliação e progresso</td>
                                <td>Alunos e resultados</td>
                            </tr>
                            <tr>
                                <td>Gestão de oficina</td>
                                <td>Registo de serviços</td>
                                <td>Gestão de reparações</td>
                                <td>Veículos e intervenções</td>
                            </tr>
                        </tbody>

                    </Table>


                    {/* Checklist interativa */}

                    <Card className="bg-light mt-4">
                        <Card.Body>

                            <h4 className="text-success">
                                <FaClipboardList /> Checklist da PAP
                            </h4>

                            <p>
                                Utiliza esta lista para refletir
                                sobre o estado de desenvolvimento
                                do teu projeto.
                            </p>

                            <div className="d-flex justify-content-between mb-2">
                                <strong>
                                    Elementos verificados
                                </strong>

                                <strong className="text-success">
                                    {totalConcluido}/
                                    {requisitosPAP.length}
                                </strong>
                            </div>

                            <div
                                className="progress mb-4"
                                style={{ height: "22px" }}
                            >
                                <div
                                    className="progress-bar bg-success"
                                    role="progressbar"
                                    aria-label="Progresso da checklist"
                                    aria-valuenow={progresso}
                                    aria-valuemin={0}
                                    aria-valuemax={100}
                                    style={{
                                        width: progresso + "%"
                                    }}
                                >
                                    {progresso}%
                                </div>
                            </div>

                            {requisitosPAP.map((item, indice) => (
                                <Form.Check
                                    key={indice}
                                    id={"pap-fullstack-" + indice}
                                    type="checkbox"
                                    className="mb-3"
                                    checked={checklist[indice]}
                                    onChange={() =>
                                        alterarChecklist(indice)
                                    }
                                    label={item}
                                />
                            ))}

                            {progresso === 100 && (
                                <Alert variant="success">
                                    <FaCheckCircle />{" "}
                                    Todos os elementos da
                                    checklist foram verificados.
                                </Alert>
                            )}

                            <Button
                                variant="outline-secondary"
                                onClick={() =>
                                    setChecklist(
                                        requisitosPAP.map(
                                            () => false
                                        )
                                    )
                                }
                            >
                                Reiniciar checklist
                            </Button>

                            <p className="text-muted small mt-3 mb-0">
                                A checklist é um instrumento
                                de autoavaliação. O estado
                                é temporário e não corresponde
                                a uma classificação da PAP.
                            </p>

                        </Card.Body>
                    </Card>


                    {/* Publicação */}

                    <h4 className="mt-4">
                        Publicação de uma aplicação Full Stack
                    </h4>

                    <Table bordered striped responsive>

                        <thead className="table-success">
                            <tr>
                                <th>Camada</th>
                                <th>Possibilidades de alojamento</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td>Frontend</td>
                                <td>
                                    GitHub Pages ou alojamento
                                    de aplicações estáticas.
                                </td>
                            </tr>
                            <tr>
                                <td>Backend</td>
                                <td>
                                    Servidor com suporte para
                                    a tecnologia selecionada.
                                </td>
                            </tr>
                            <tr>
                                <td>Base de dados</td>
                                <td>
                                    Servidor de base de dados
                                    próprio ou serviço gerido.
                                </td>
                            </tr>
                        </tbody>

                    </Table>

                    <Alert variant="info">
                        O GitHub Pages permite publicar
                        o frontend de uma aplicação React,
                        mas não executa diretamente
                        servidores Express nem MySQL.
                    </Alert>

                    <Alert variant="success" className="mb-0">
                        Uma PAP de qualidade deve demonstrar
                        não apenas o funcionamento da
                        aplicação, mas também a organização
                        do código, a segurança, os testes
                        e a documentação do projeto.
                    </Alert>

                </Card.Body>
            </Card>


            {/* 4. AVALIAR CONHECIMENTOS */}

            <Questionario
                titulo="4. Avaliar conhecimentos"
                perguntas={questionarioFullStack}
                tema="Aplicação Full Stack"
            />


            {/* Síntese dos módulos */}

            <Card
                className="shadow-sm mt-4 mb-4 text-white"
                style={{ backgroundColor: "#18543e" }}
            >
                <Card.Body className="text-center py-4">

                    <FaGraduationCap size={55} />

                    <h3 className="mt-3">
                        Da Programação à PAP
                    </h3>

                    <p>
                        Concluíste o percurso pelos
                        quatro módulos fundamentais
                        do CodeLab.
                    </p>

                    <Row className="g-3 my-3">

                        {[
                            "Programação",
                            "Programação Orientada a Objetos",
                            "Bases de Dados",
                            "Ligação a Bases de Dados"
                        ].map(item => (
                            <Col md={6} key={item}>

                                <div className="border rounded p-3 h-100">
                                    <FaCheckCircle />{" "}
                                    {item}
                                </div>

                            </Col>
                        ))}

                    </Row>

                    <h5 className="mt-4">
                        Aprender. Programar. Criar. Continuar.
                    </h5>

                    <p className="mb-0">
                        Aplica os conhecimentos adquiridos
                        no desenvolvimento dos teus projetos.
                    </p>

                </Card.Body>
            </Card>


            {/* Navegação */}

            <Button
                as={Link}
                to="/ligacao-bd"
                variant="outline-success"
                className="mt-3"
            >
                <FaArrowLeft /> Voltar à Ligação a BD
            </Button>

        </Container>
    );
}

export default AplicacaoFullStack;