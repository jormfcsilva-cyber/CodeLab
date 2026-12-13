import GuiaoGitHub from "../../components/GuiaoGitHub";
import Questionario from "../../components/Questionario";
import perguntas from "../../data/questionarioDesenvolvimentoGitHub";
import {
    Button,
    Card,
    Container
} from "react-bootstrap";

import { Link } from "react-router-dom";

import {
    FaGithub,
    FaArrowLeft
} from "react-icons/fa";

import SimuladorGit
    from "../../components/SimuladorGit";


function DesenvolvimentoGitHub() {

    return (

        <Container className="py-4">

            <div className="text-center mb-4">

                <FaGithub
                    size={60}
                    color="#247650"
                />

                <h1 className="titulo-principal mt-3">

                    Desenvolvimento e GitHub

                </h1>

                <p className="lead">

                    Do código ao controlo de versões.

                </p>

                <p className="text-muted">

                    Aprende a organizar, desenvolver
                    e gerir as versões do teu projeto.

                </p>

            </div>

            <Card className="shadow-sm mb-4">

                <Card.Body>

                    <h2 className="text-success">

                        1. Aprender

                    </h2>

                    <p>

                        Git é um sistema distribuído
                        de controlo de versões que permite
                        registar e acompanhar as alterações
                        efetuadas num projeto.

                    </p>

                    <p>

                        GitHub é uma plataforma que permite
                        alojar repositórios Git, colaborar
                        e partilhar projetos.

                    </p>

                </Card.Body>

            </Card>

            <Card className="shadow-sm mb-4">

                <Card.Body>

                    <h2 className="text-success">

                        2. Compreender

                    </h2>

                    <p>

                        O Working Directory contém os ficheiros de trabalho; a Staging Area prepara a próxima versão e o repositório guarda os commits. O fluxo de trabalho Git envolve
                        a alteração dos ficheiros,
                        a preparação das alterações
                        e a criação de commits.

                    </p>

                    <pre className="bg-dark text-light p-3 rounded">

                        <code>{`git init
git status
git add .
git commit -m "Versão inicial"
git log
git switch -c desenvolvimento
git switch main
git merge desenvolvimento
git remote add origin URL
git push -u origin main
git fetch
git pull
git tag v1.0.0`}</code>

                    </pre>
<p>Fetch obtém alterações sem as integrar; pull obtém e integra. Um merge pode exigir resolução de conflitos. Uma tag identifica uma versão; uma release no GitHub pode incluir notas e ficheiros. O README documenta o projeto e o .gitignore exclui ficheiros não versionados que correspondam às regras.</p><p>O laboratório simula Git e GitHub: não envia ficheiros para a Internet, resolve conflitos ao nível do ficheiro e suporta regras simples de ignore.</p>

                </Card.Body>

            </Card>

            <h2 className="text-success mb-3">

                3. Experimentar

            </h2>

            <GuiaoGitHub />
            <SimuladorGit />

            <Card className="shadow-sm mt-4 mb-4">

                <Card.Body>

                    <h2 className="text-success">

                        Aplicação à PAP

                    </h2>

                    <p>

                        Organiza o código do teu projeto
                        e cria commits com mensagens claras
                        que documentem a sua evolução.

                    </p>

                </Card.Body>

            </Card>

            <Questionario titulo="4. Avaliar conhecimentos" perguntas={perguntas} tema="Desenvolvimento e GitHub" />
            <Button
                as={Link}
                to="/laboratorio-pap"
                variant="outline-success"
            >

                <FaArrowLeft className="me-2" />

                Voltar ao Laboratório PAP

            </Button>

        </Container>

    );

}

export default DesenvolvimentoGitHub;