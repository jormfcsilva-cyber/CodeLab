
import { useState } from "react";

import {
    Alert,
    Badge,
    Button,
    Card,
    Form,
    Table
} from "react-bootstrap";

import {
    FaCodeBranch,
    FaPlus,
    FaTrash,
    FaCheckCircle,
    FaExchangeAlt
} from "react-icons/fa";

import {

    criarBranch,
    criarEMudarBranch,
    mudarBranch,
    integrarBranch,
    eliminarBranch,
    obterCommitAtual,
    existemAlteracoesPendentes,
    eAntecessor

} from "../../services/servicoGit";


function GestorBranches({ modelo, executar }) {

    const [nomeBranch, setNomeBranch] =
        useState("");

    const [branchOrigem, setBranchOrigem] =
        useState("");

    const [mudarAutomaticamente, setMudarAutomaticamente] =
        useState(true);

    const branches = Object.entries(modelo.branches);

    const pendentes =
        existemAlteracoesPendentes(modelo);

    const commitAtual =
        obterCommitAtual(modelo);


    function submeterBranch(e) {

        e.preventDefault();

        const nome = nomeBranch.trim();

        const resultado = mudarAutomaticamente

            ? criarEMudarBranch(modelo, nome)

            : criarBranch(modelo, nome);

        const comando = mudarAutomaticamente

            ? `git switch -c ${nome}`

            : `git branch ${nome}`;

        if (executar(resultado, comando)) {

            setNomeBranch("");

        }

    }


    function efetuarMerge(e) {

        e.preventDefault();

        const resultado = integrarBranch(
            modelo,
            branchOrigem
        );

        if (executar(
            resultado,
            `git merge ${branchOrigem}`
        )) {

            setBranchOrigem("");

        }

    }


    function removerBranch(nome) {

        if (!window.confirm(
            `Eliminar o ramo ${nome}?`
        )) {
            return;
        }

        executar(

            eliminarBranch(modelo, nome),

            `git branch -d ${nome}`

        );

    }


    // Representação dos commits e respetivas referências

    const largura = Math.max(
        650,
        modelo.commits.length * 140 + 100
    );

    const posicoes = new Map(

        modelo.commits.map((commit, i) => [

            commit.id,

            {
                x: 70 + i * 140,
                y: 80
            }

        ])

    );


    return (

        <>

            <h5 className="text-success">

                <FaCodeBranch className="me-2" />

                Branches e Merge

            </h5>

            <p className="text-muted">

                Desenvolve funcionalidades em ramos
                independentes e integra as alterações
                no ramo principal.

            </p>

            <Alert variant="success">

                Ramo atual:{" "}

                <strong>{modelo.branchAtual}</strong>

                {" — "}

                Commit:{" "}

                <strong>
                    {commitAtual?.id || "Sem commits"}
                </strong>

            </Alert>

            {pendentes && (

                <Alert variant="warning">

                    Existem alterações pendentes.
                    Efetua um commit antes de mudar
                    de ramo ou realizar um merge.

                </Alert>

            )}

            {/* CRIAR BRANCH */}

            <Card className="mb-4">

                <Card.Header>

                    Criar um novo ramo

                </Card.Header>

                <Card.Body>

                    <Form onSubmit={submeterBranch}>

                        <Form.Group className="mb-3">

                            <Form.Label>
                                Nome do ramo
                            </Form.Label>

                            <Form.Control
                                value={nomeBranch}
                                placeholder="Ex.: desenvolvimento"
                                onChange={e =>
                                    setNomeBranch(e.target.value)
                                }
                            />

                        </Form.Group>

                        <Form.Check
                            type="checkbox"
                            className="mb-3"
                            label="Mudar automaticamente para o novo ramo"
                            checked={mudarAutomaticamente}
                            onChange={e =>
                                setMudarAutomaticamente(
                                    e.target.checked
                                )
                            }
                        />

                        <Button
                            type="submit"
                            variant="success"
                            disabled={
                                !modelo.inicializado ||
                                !commitAtual ||
                                !nomeBranch.trim()
                            }
                        >

                            <FaPlus className="me-2" />

                            {mudarAutomaticamente
                                ? "git switch -c"
                                : "git branch"}

                        </Button>

                    </Form>

                </Card.Body>

            </Card>

            {/* LISTAGEM DE BRANCHES */}

            <h5 className="text-success">

                Ramos do repositório

            </h5>

            <Table
                responsive
                bordered
                hover
                className="align-middle mb-4"
            >

                <thead className="table-success">

                    <tr>

                        <th>Ramo</th>
                        <th>Último commit</th>
                        <th>Estado</th>
                        <th>Ações</th>

                    </tr>

                </thead>

                <tbody>

                    {branches.map(([nome, id]) => (

                        <tr key={nome}>

                            <td>

                                <FaCodeBranch
                                    className="me-2 text-success"
                                />

                                {nome}

                            </td>

                            <td>

                                <code>
                                    {id || "Sem commits"}
                                </code>

                            </td>

                            <td>

                                {nome === modelo.branchAtual ? (

                                    <Badge bg="success">

                                        <FaCheckCircle
                                            className="me-1"
                                        />

                                        Atual

                                    </Badge>

                                ) : (

                                    <Badge bg="secondary">

                                        Inativo

                                    </Badge>

                                )}

                            </td>

                            <td>

                                <div className="d-flex flex-wrap gap-2">

                                    <Button
                                        size="sm"
                                        variant="outline-success"
                                        disabled={
                                            nome === modelo.branchAtual ||
                                            pendentes
                                        }
                                        onClick={() =>
                                            executar(

                                                mudarBranch(modelo, nome),

                                                `git switch ${nome}`

                                            )
                                        }
                                    >

                                        <FaExchangeAlt
                                            className="me-1"
                                        />

                                        git switch

                                    </Button>

                                    <Button
                                        size="sm"
                                        variant="outline-danger"
                                        title="Eliminar ramo"
                                        disabled={
                                            nome === "main" ||
                                            nome === modelo.branchAtual ||
                                            !eAntecessor(
                                                modelo,
                                                id,
                                                modelo.branches[
                                                modelo.branchAtual
                                                ]
                                            )
                                        }
                                        onClick={() =>
                                            removerBranch(nome)
                                        }
                                    >

                                        <FaTrash />

                                    </Button>

                                </div>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </Table>

            {/* MERGE */}

            <Card className="mb-4">

                <Card.Header>

                    Integrar alterações — Merge

                </Card.Header>

                <Card.Body>

                    <Form onSubmit={efetuarMerge}>

                        <Form.Group className="mb-3">

                            <Form.Label>
                                Ramo de origem
                            </Form.Label>

                            <Form.Select
                                value={branchOrigem}
                                onChange={e =>
                                    setBranchOrigem(e.target.value)
                                }
                            >

                                <option value="">
                                    Selecionar ramo
                                </option>

                                {branches
                                    .filter(([nome]) =>
                                        nome !== modelo.branchAtual
                                    )
                                    .map(([nome]) => (

                                        <option
                                            key={nome}
                                            value={nome}
                                        >

                                            {nome}

                                        </option>

                                    ))}

                            </Form.Select>

                        </Form.Group>

                        <p>

                            Ramo de destino:{" "}

                            <strong>
                                {modelo.branchAtual}
                            </strong>

                        </p>

                        <Button
                            type="submit"
                            variant="success"
                            disabled={
                                !branchOrigem ||
                                branchOrigem === modelo.branchAtual ||
                                pendentes
                            }
                        >

                            git merge

                        </Button>

                    </Form>

                </Card.Body>

            </Card>

            {/* DIAGRAMA DE COMMITS */}

            <Card className="mb-4">

                <Card.Header>

                    Histórico gráfico de commits

                </Card.Header>

                <Card.Body>

                    {!modelo.commits.length ? (

                        <Alert variant="info" className="mb-0">

                            Cria o primeiro commit para
                            visualizar o histórico.

                        </Alert>

                    ) : (

                        <div style={{ overflowX: "auto" }}>

                            <svg
                                width={largura}
                                height={
                                    180 + branches.length * 28
                                }
                                viewBox={
                                    `0 0 ${largura} ${180 + branches.length * 28
                                    }`
                                }
                            >

                                {/* LIGAÇÕES ENTRE COMMITS */}

                                {modelo.commits.map(commit => {

                                    const destino =
                                        posicoes.get(commit.id);

                                    return commit.pais.map(pai => {

                                        const origem =
                                            posicoes.get(pai);

                                        if (!origem) {
                                            return null;
                                        }

                                        return (

                                            <path
                                                key={`${pai}-${commit.id}`}
                                                d={
                                                    destino.x - origem.x > 140

                                                        ? `M ${origem.x} 80
                                                           Q ${(origem.x + destino.x) / 2}
                                                           10 ${destino.x} 80`

                                                        : `M ${origem.x} 80
                                                           L ${destino.x} 80`
                                                }
                                                fill="none"
                                                stroke="#78968a"
                                                strokeWidth="3"
                                            />

                                        );

                                    });

                                })}

                                {/* COMMITS */}

                                {modelo.commits.map(commit => {

                                    const { x, y } =
                                        posicoes.get(commit.id);

                                    const cor =
                                        commit.branch === "main"
                                            ? "#247650"
                                            : "#0d6efd";

                                    return (

                                        <g key={commit.id}>

                                            <title>
                                                {commit.mensagem}
                                            </title>

                                            <circle
                                                cx={x}
                                                cy={y}
                                                r="12"
                                                fill={cor}
                                            />

                                            <text
                                                x={x}
                                                y={y + 32}
                                                textAnchor="middle"
                                                fontSize="12"
                                                fill={cor}
                                            >

                                                {commit.id}

                                            </text>

                                            <text
                                                x={x}
                                                y={y + 49}
                                                textAnchor="middle"
                                                fontSize="11"
                                                fill="#555"
                                            >

                                                {commit.mensagem.length > 19

                                                    ? commit.mensagem.slice(0, 19)
                                                    + "..."

                                                    : commit.mensagem}

                                            </text>

                                        </g>

                                    );

                                })}

                                {/* REFERÊNCIAS DOS RAMOS */}

                                {branches.map(([nome, id], i) => {

                                    const posicao =
                                        posicoes.get(id);

                                    if (!posicao) {
                                        return null;
                                    }

                                    const y = 155 + i * 28;

                                    const atual =
                                        nome === modelo.branchAtual;

                                    return (

                                        <g key={nome}>

                                            <line
                                                x1={posicao.x}
                                                y1="135"
                                                x2={posicao.x}
                                                y2={y}
                                                stroke="#adb5bd"
                                                strokeDasharray="3 3"
                                            />

                                            <rect
                                                x={posicao.x - 62}
                                                y={y}
                                                width="124"
                                                height="23"
                                                rx="5"
                                                fill={
                                                    atual
                                                        ? "#247650"
                                                        : "#6c757d"
                                                }
                                            />

                                            <title>{nome}</title>

                                            <text
                                                x={posicao.x}
                                                y={y + 15}
                                                fontSize="11"
                                                fill="white"
                                                textAnchor="middle"
                                            >

                                                {nome.length > 16

                                                    ? nome.slice(0, 16)
                                                    + "..."

                                                    : nome}

                                            </text>

                                        </g>

                                    );

                                })}

                            </svg>

                        </div>

                    )}

                    <div className="d-flex flex-wrap gap-3 mt-3">

                        <small className="text-success">

                            ● Commit criado em main

                        </small>

                        <small className="text-primary">

                            ● Commit criado noutro ramo

                        </small>

                    </div>

                </Card.Body>

            </Card>

            <Alert variant="info" className="mb-0">

                Esta versão suporta merge fast-forward.
                Quando os ramos possuem históricos
                divergentes, a integração é bloqueada
                para proteger os dados do projeto.

            </Alert>

        </>

    );

}

export default GestorBranches;
