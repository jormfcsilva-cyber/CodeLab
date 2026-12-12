const questionarioFullStack = [
    {
        id: 1,
        pergunta: "O que caracteriza uma aplicação Full Stack?",
        opcoes: [
            "Utilizar exclusivamente HTML",
            "Integrar frontend, backend e acesso a dados",
            "Não utilizar bases de dados",
            "Funcionar apenas num servidor local"
        ],
        correta: 1,
        explicacao: "Uma aplicação Full Stack integra a interface, a lógica do servidor e, habitualmente, a persistência dos dados."
    },
    {
        id: 2,
        pergunta: "Qual é a principal responsabilidade do frontend?",
        opcoes: [
            "Administrar diretamente o SGBD",
            "Guardar credenciais do servidor",
            "Apresentar a interface e permitir a interação",
            "Executar todas as regras de segurança"
        ],
        correta: 2,
        explicacao: "O frontend permite a interação entre o utilizador e a aplicação."
    },
    {
        id: 3,
        pergunta: "Qual é a função do Express numa aplicação Node.js?",
        opcoes: [
            "Facilitar a criação de servidores e APIs HTTP",
            "Substituir o MySQL",
            "Criar folhas de estilo CSS",
            "Compilar componentes React"
        ],
        correta: 0,
        explicacao: "O Express facilita a implementação de servidores Web, rotas e APIs."
    },
    {
        id: 4,
        pergunta: "Qual é a finalidade de fetch() no frontend?",
        opcoes: [
            "Criar tabelas SQL",
            "Instalar bibliotecas",
            "Compilar o backend",
            "Efetuar pedidos HTTP"
        ],
        correta: 3,
        explicacao: "A função fetch() permite comunicar com servidores através de pedidos HTTP."
    },
    {
        id: 5,
        pergunta: "Que método HTTP é normalmente utilizado para criar um produto?",
        opcoes: [
            "GET",
            "POST",
            "DELETE",
            "HEAD"
        ],
        correta: 1,
        explicacao: "O método POST é habitualmente utilizado para criar novos recursos."
    },
    {
        id: 6,
        pergunta: "Qual é a resposta HTTP adequada após a criação bem-sucedida de um recurso?",
        opcoes: [
            "404 Not Found",
            "500 Internal Server Error",
            "201 Created",
            "403 Forbidden"
        ],
        correta: 2,
        explicacao: "O código 201 indica que foi criado um novo recurso."
    },
    {
        id: 7,
        pergunta: "Onde devem ser executadas as consultas SQL numa aplicação Web Full Stack tradicional?",
        opcoes: [
            "Na camada de acesso a dados do backend",
            "Diretamente no navegador",
            "No ficheiro CSS",
            "No formulário HTML"
        ],
        correta: 0,
        explicacao: "O backend comunica com o SGBD, evitando expor diretamente a base de dados ao navegador."
    },
    {
        id: 8,
        pergunta: "Qual é a finalidade do mecanismo CORS?",
        opcoes: [
            "Encriptar palavras-passe",
            "Criar automaticamente tabelas",
            "Substituir a autenticação",
            "Controlar o acesso do navegador a recursos de outras origens"
        ],
        correta: 3,
        explicacao: "CORS permite ao servidor indicar quais as origens autorizadas pelo navegador a aceder aos seus recursos. Não substitui a autenticação."
    },
    {
        id: 9,
        pergunta: "Onde devem ser guardadas as credenciais MySQL?",
        opcoes: [
            "No componente App.jsx",
            "Na configuração protegida do backend",
            "Num repositório público",
            "Nas variáveis VITE_ do frontend"
        ],
        correta: 1,
        explicacao: "As credenciais devem permanecer no servidor e não ser incluídas no código enviado ao navegador."
    },
    {
        id: 10,
        pergunta: "Qual é a melhor abordagem para desenvolver uma PAP Full Stack?",
        opcoes: [
            "Começar pela publicação sem realizar testes",
            "Implementar todas as funcionalidades simultaneamente",
            "Planear, desenvolver por etapas, testar e documentar",
            "Ignorar a arquitetura e as regras de negócio"
        ],
        correta: 2,
        explicacao: "O desenvolvimento incremental facilita a organização, a deteção de erros, os testes e a manutenção."
    }
];

export default questionarioFullStack;