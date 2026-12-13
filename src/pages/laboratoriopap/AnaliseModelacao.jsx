import {
    Alert,
    Button,
    Card,
    Col,
    Container,
    Row,
    Table
} from "react-bootstrap";

import { Link } from "react-router-dom";

import {
    FaSitemap,
    FaArrowLeft,
    FaBookOpen,
    FaProjectDiagram,
    FaDatabase,
    FaDesktop,
    FaGraduationCap,
    FaCheckCircle,
    FaLightbulb
} from "react-icons/fa";

import SimuladorModelacao
    from "../../components/SimuladorModelacao";

import Questionario
    from "../../components/Questionario";

import questionarioAnaliseModelacao
    from "../../data/questionarioAnaliseModelacao";

function AnaliseModelacao() {

    const etapas = [

        {
            titulo: "Análise de requisitos",
            descricao:
                "Identificar as necessidades dos utilizadores " +
                "e as funcionalidades do sistema.",
            Icone: FaBookOpen
        },

        {
            titulo: "Modelação UML",
            descricao:
                "Representar os atores, casos de utilização " +
                "e interações com o sistema.",
            Icone: FaProjectDiagram
        },

        {
            titulo: "Modelação de dados",
            descricao:
                "Definir entidades, atributos, chaves " +
                "e relacionamentos.",
            Icone: FaDatabase
        },

        {
            titulo: "Interfaces",
            descricao:
                "Planear os ecrãs e a interação " +
                "com os utilizadores.",
            Icone: FaDesktop
        }

    ];

    const entregaveis = [

        "Descrição e objetivos do projeto.",
        "Lista de requisitos funcionais e não funcionais.",
        "Identificação dos atores.",
        "Descrição dos casos de utilização.",
        "Diagrama UML de casos de utilização.",
        "Modelo de dados com entidades e atributos.",
        "Diagrama Entidade-Relacionamento.",
        "Planeamento das interfaces da aplicação.",
        "Documentação técnica da análise e modelação."

    ];

    return (

        <Container className="py-4">

            {/* CABEÇALHO */}

            <div className="text-center mb-4">

                <FaSitemap
                    size={60}
                    color="#247650"
                />

                <h1 className="titulo-principal mt-3">
                    Análise e modelação
                </h1>

                <p className="lead">
                    Da ideia ao modelo, do modelo ao código.
                </p>

                <p className="text-muted">
                    Aprende a transformar uma ideia
                    num projeto de software estruturado.
                </p>

            </div>

            {/* 1. APRENDER */}

            <Card className="shadow-sm mb-4">

                <Card.Body>

                    <h2 className="text-success mb-3">
                        1. Aprender
                    </h2>

                    <p>

                        Antes de começar a programar,
                        é importante compreender o problema,
                        identificar as necessidades dos
                        utilizadores e definir a estrutura
                        da aplicação.

                    </p>

                    <p>

                        A análise e a modelação permitem
                        reduzir erros, melhorar a organização
                        do projeto e facilitar a comunicação
                        entre os intervenientes.

                    </p>

                    <Row className="g-3 mb-4">

                        {etapas.map(
                            ({ titulo, descricao, Icone }) => (

                                <Col md={6} lg={3} key={titulo}>

                                    <Card className="h-100 text-center">

                                        <Card.Body>

                                            <Icone
                                                size={32}
                                                color="#247650"
                                                className="mb-3"
                                            />

                                            <h6 className="text-success">
                                                {titulo}
                                            </h6>

                                            <p className="small mb-0">
                                                {descricao}
                                            </p>

                                        </Card.Body>

                                    </Card>

                                </Col>

                            )
                        )}

                    </Row>

                    <h4 className="text-success">
                        Requisitos funcionais e não funcionais
                    </h4>

                    <Table responsive bordered>

                        <thead className="table-success">

                            <tr>
                                <th>Tipo</th>
                                <th>Descrição</th>
                                <th>Exemplo</th>
                            </tr>

                        </thead>

                        <tbody>

                            <tr>
                                <td>Funcional</td>
                                <td>
                                    Define o que o sistema deve fazer.
                                </td>
                                <td>
                                    Registar um novo cliente.
                                </td>
                            </tr>

                            <tr>
                                <td>Não funcional</td>
                                <td>
                                    Define características de qualidade
                                    ou restrições do sistema.
                                </td>
                                <td>
                                    Responder em menos de dois segundos.
                                </td>
                            </tr>

                        </tbody>

                    </Table>

                    <h4 className="text-success mt-4">
                        Modelação UML
                    </h4>

                    <p>

                        UML (Unified Modeling Language)
                        é uma linguagem de modelação
                        utilizada para representar
                        diferentes aspetos de um sistema.

                    </p>

                    <Table responsive bordered>

                        <thead className="table-success">

                            <tr>
                                <th>Diagrama</th>
                                <th>Finalidade</th>
                            </tr>

                        </thead>

                        <tbody>

                            <tr>
                                <td>Casos de utilização</td>
                                <td>
                                    Representar as funcionalidades
                                    e os atores do sistema.
                                </td>
                            </tr>

                            <tr>
                                <td>Classes</td>
                                <td>
                                    Representar classes, atributos,
                                    métodos e relações.
                                </td>
                            </tr>

                            <tr>
                                <td>Sequência</td>
                                <td>
                                    Representar a troca de mensagens
                                    entre participantes ao longo do tempo.
                                </td>
                            </tr>

                            <tr>
                                <td>Atividades</td>
                                <td>
                                    Representar fluxos de trabalho
                                    e decisões.
                                </td>
                            </tr>

                        </tbody>

                    </Table>

                    <h4 className="text-success mt-4">
                        Modelação de dados
                    </h4>

                    <p>

                        O modelo Entidade-Relacionamento
                        permite representar as entidades
                        relevantes para o sistema e as
                        associações existentes entre elas.

                    </p>

                    <Table responsive bordered>

                        <thead className="table-success">

                            <tr>
                                <th>Conceito</th>
                                <th>Descrição</th>
                            </tr>

                        </thead>

                        <tbody>

                            <tr>
                                <td>Entidade</td>
                                <td>
                                    Objeto ou conceito relevante
                                    para o sistema.
                                </td>
                            </tr>

                            <tr>
                                <td>Atributo</td>
                                <td>
                                    Característica de uma entidade.
                                </td>
                            </tr>

                            <tr>
                                <td>PK — Primary Key</td>
                                <td>
                                    Identifica unicamente um registo.
                                </td>
                            </tr>

                            <tr>
                                <td>FK — Foreign Key</td>
                                <td>
                                    Referencia uma chave de uma tabela.
                                </td>
                            </tr>

                            <tr>
                                <td>Cardinalidade</td>
                                <td>
                                    Representa a multiplicidade
                                    de um relacionamento.
                                </td>
                            </tr>

                        </tbody>

                    </Table>

                    <h4 className="text-success mt-4">
                        Planeamento e prototipagem de interfaces
                    </h4>

                    <p>

                        O planeamento das interfaces permite
                        definir os ecrãs, os campos,
                        os menus e os mecanismos de navegação
                        antes da implementação.

                    </p>

                    <p>

                        Um protótipo pode ser um esboço em papel,
                        um wireframe ou uma representação
                        interativa da futura aplicação.

                    </p>

                    <Alert variant="success" className="mb-0">

                        <FaLightbulb className="me-2" />

                        <strong>Ideia fundamental:</strong>{" "}

                        Uma boa modelação ajuda a programar
                        com objetivos claros e a reduzir
                        alterações desnecessárias.

                    </Alert>

                </Card.Body>

            </Card>

            {/* 2. COMPREENDER */}

            <Card className="shadow-sm mb-4">

                <Card.Body>

                    <h2 className="text-success mb-3">
                        2. Compreender
                    </h2>

                    <h4>Exemplo — CodeLab Shop</h4>

                    <p>

                        Pretende-se desenvolver uma aplicação
                        para gerir produtos, clientes,
                        vendas e stocks de uma loja.

                    </p>

                    <h5 className="text-success mt-4">
                        Exemplo de requisitos
                    </h5>

                    <Table responsive bordered>

                        <thead className="table-success">

                            <tr>
                                <th>ID</th>
                                <th>Tipo</th>
                                <th>Descrição</th>
                            </tr>

                        </thead>

                        <tbody>

                            <tr>
                                <td>RF01</td>
                                <td>Funcional</td>
                                <td>Gerir produtos.</td>
                            </tr>

                            <tr>
                                <td>RF02</td>
                                <td>Funcional</td>
                                <td>Registar clientes.</td>
                            </tr>

                            <tr>
                                <td>RF03</td>
                                <td>Funcional</td>
                                <td>Registar vendas.</td>
                            </tr>

                            <tr>
                                <td>RNF01</td>
                                <td>Não funcional</td>
                                <td>Proteger os dados dos utilizadores.</td>
                            </tr>

                        </tbody>

                    </Table>

                    <h5 className="text-success mt-4">
                        Exemplo de caso de utilização
                    </h5>

                    <Card className="bg-light mb-4">

                        <Card.Body>

                            <h5>Registar venda</h5>

                            <p>
                                <strong>Ator:</strong>{" "}
                                Funcionário.
                            </p>

                            <p>
                                <strong>Pré-condição:</strong>{" "}
                                Funcionário autenticado.
                            </p>

                            <strong>Fluxo principal:</strong>

                            <ol className="mt-2">

                                <li>Selecionar o cliente.</li>

                                <li>Selecionar os produtos.</li>

                                <li>Introduzir as quantidades.</li>

                                <li>Verificar o stock disponível.</li>

                                <li>Calcular o valor total.</li>

                                <li>Confirmar a venda.</li>

                            </ol>

                            <p>
                                <strong>Fluxo alternativo:</strong>{" "}
                                Informar o funcionário quando
                                não existe stock suficiente.
                            </p>

                            <p className="mb-0">
                                <strong>Pós-condição:</strong>{" "}
                                Venda registada e stock atualizado.
                            </p>

                        </Card.Body>

                    </Card>

                    <h5 className="text-success">
                        Exemplo de modelo relacional
                    </h5>

                    <pre className="bg-dark text-light p-3 rounded">

                        <code>{`Clientes
    id_cliente (PK)
    nome
    email

Produtos
    id_produto (PK)
    nome
    preco
    stock

Vendas
    id_venda (PK)
    id_cliente (FK)
    data

DetalhesVenda
    id_detalhe (PK)
    id_venda (FK)
    id_produto (FK)
    quantidade
    preco_unitario`}</code>

                    </pre>

                    <h5 className="text-success mt-4">
                        Relacionamentos
                    </h5>

                    <Table responsive bordered>

                        <thead className="table-success">

                            <tr>
                                <th>Origem</th>
                                <th>Cardinalidade</th>
                                <th>Destino</th>
                            </tr>

                        </thead>

                        <tbody>

                            <tr>
                                <td>Clientes</td>
                                <td>1:N</td>
                                <td>Vendas</td>
                            </tr>

                            <tr>
                                <td>Vendas</td>
                                <td>1:N</td>
                                <td>DetalhesVenda</td>
                            </tr>

                            <tr>
                                <td>Produtos</td>
                                <td>1:N</td>
                                <td>DetalhesVenda</td>
                            </tr>

                        </tbody>

                    </Table>

                    <Alert variant="info" className="mb-0">

                        A entidade DetalhesVenda permite
                        representar a associação muitos para
                        muitos entre vendas e produtos.

                    </Alert>

                </Card.Body>

            </Card>

            {/* 3. EXPERIMENTAR */}

            <Card className="shadow-sm mb-4">

                <Card.Body>

                    <h2 className="text-success mb-3">
                        3. Experimentar
                    </h2>

                    <p>

                        Explora o exemplo CodeLab Shop
                        ou cria um modelo para o teu
                        próprio projeto.

                    </p>

                    <SimuladorModelacao />

                </Card.Body>

            </Card>

            {/* APLICAÇÃO À PAP */}

            <Card className="shadow-sm mb-4">

                <Card.Body>

                    <h2 className="text-success mb-3">

                        <FaGraduationCap className="me-2" />

                        Aplicação à PAP

                    </h2>

                    <p>

                        Utiliza o CodeLab Modeling Lab
                        para estruturar a análise e a
                        modelação da tua Prova de
                        Aptidão Profissional.

                    </p>

                    <h5 className="text-success">
                        Documentação recomendada
                    </h5>

                    {entregaveis.map(item => (

                        <div
                            key={item}
                            className="d-flex align-items-start mb-2"
                        >

                            <FaCheckCircle
                                className="text-success me-2 mt-1"
                            />

                            <span>{item}</span>

                        </div>

                    ))}

                    <Alert variant="light" className="border mt-4">

                        <h5 className="text-success">
                            Questões para reflexão
                        </h5>

                        <ol className="mb-0">

                            <li>
                                Que problema pretende resolver
                                a minha aplicação?
                            </li>

                            <li>
                                Quem são os seus utilizadores?
                            </li>

                            <li>
                                Quais são as funcionalidades
                                essenciais?
                            </li>

                            <li>
                                Que dados preciso de armazenar?
                            </li>

                            <li>
                                Como se relacionam esses dados?
                            </li>

                            <li>
                                Que interfaces preciso de desenvolver?
                            </li>

                            <li>
                                Como posso verificar se os requisitos
                                foram implementados?
                            </li>

                        </ol>

                    </Alert>

                    <Alert variant="warning" className="mb-0">

                        <strong>Não te esqueças:</strong>{" "}

                        guarda regularmente o projeto e exporta
                        uma cópia em JSON. Os dados guardados
                        no navegador não são automaticamente
                        sincronizados entre computadores.

                    </Alert>

                </Card.Body>

            </Card>

            {/* 4. AVALIAR CONHECIMENTOS */}

            <Questionario
                titulo="4. Avaliar conhecimentos"
                perguntas={questionarioAnaliseModelacao}
                tema="Análise e modelação"
            />

            {/* NAVEGAÇÃO */}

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

export default AnaliseModelacao;