export const CHAVE_GIT = "codelab-git-lab-v1";

export const comandosGit = [

    {
        comando: "git init",
        descricao: "Inicializar um repositório local."
    },
    {
        comando: "git status",
        descricao: "Consultar o estado dos ficheiros."
    },
    {
        comando: "git add .",
        descricao: "Preparar todas as alterações."
    },
    {
        comando: 'git commit -m "Mensagem"',
        descricao: "Registar as alterações preparadas."
    },
    {
        comando: "git log",
        descricao: "Consultar o histórico de commits."
    },
    {
        comando: "git push",
        descricao: "Enviar commits para o repositório remoto."
    },
    {
        comando: "git pull",
        descricao: "Obter e integrar alterações remotas."
    },
    {
        comando: "git branch",
        descricao: "Consultar os ramos existentes."
    },
    {
        comando: "git switch -c desenvolvimento",
        descricao: "Criar e mudar para um novo ramo."
    },
    {
        comando: "git switch main",
        descricao: "Mudar para o ramo principal."
    },
    {
        comando: "git merge desenvolvimento",
        descricao: "Integrar as alterações de outro ramo."
    },
    {
        comando: "git tag v1.0.0",
        descricao: "Identificar uma versão do projeto."
    }

];

export function criarRepositorioVazio() {

    return {

        projeto: "A minha PAP",

        inicializado: false,

        remoto: "",

        branchAtual: "main",

        ficheiros: {},

        staging: {},

        commits: [],

        branches: {
            main: null
        },

        branchesRemotas: {},

        commitsRemotos: [],

        tags: {},

        historico: []

    };

}

export function criarExemploGit() {

    return {

        ...criarRepositorioVazio(),

        projeto: "CodeLab Shop",

        inicializado: true,

        remoto: "origin",

        ficheiros: {

            "README.md": `# CodeLab Shop

Aplicação de gestão de produtos,
clientes, vendas e stocks.

Projeto desenvolvido no âmbito da PAP.`,

            ".gitignore": `node_modules/
dist/
.env
*.log`,

            "src/App.jsx": `function App() {

    return (
        <h1>CodeLab Shop</h1>
    );

}

export default App;`,

            "src/App.css": `body {
    font-family: Arial, sans-serif;
    background-color: #eef3ef;
}`,

            "package.json": JSON.stringify({

                name: "codelab-shop",
                version: "1.0.0",
                private: true

            }, null, 4)

        }

    };

}