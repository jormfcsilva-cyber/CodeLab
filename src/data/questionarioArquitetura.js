const questionarioArquitetura = [
    {
        id: 1,
        pergunta: "Qual é a principal função do frontend?",
        opcoes: [
            "Gerir fisicamente os discos do servidor",
            "Apresentar a interface e interagir com o utilizador",
            "Executar exclusivamente instruções SQL",
            "Substituir o sistema operativo"
        ],
        correta: 1,
        explicacao:
            "O frontend é responsável pela interface e pela interação com o utilizador."
    },
    {
        id: 2,
        pergunta: "Qual é a principal função do backend?",
        opcoes: [
            "Definir apenas as cores da aplicação",
            "Substituir o navegador",
            "Processar pedidos e executar a lógica da aplicação",
            "Apresentar exclusivamente imagens"
        ],
        correta: 2,
        explicacao:
            "O backend processa pedidos, aplica regras de negócio e comunica com a base de dados."
    },
    {
        id: 3,
        pergunta: "Qual destas tecnologias é utilizada no frontend do CodeLab?",
        opcoes: [
            "React",
            "MySQL",
            "MariaDB",
            "Express"
        ],
        correta: 0,
        explicacao:
            "React é uma biblioteca JavaScript utilizada na construção de interfaces."
    },
    {
        id: 4,
        pergunta: "Qual destas tecnologias permite desenvolver um backend em JavaScript?",
        opcoes: [
            "CSS",
            "HTML",
            "MySQL Workbench",
            "Node.js"
        ],
        correta: 3,
        explicacao:
            "Node.js permite executar JavaScript fora do navegador, incluindo em servidores."
    },
    {
        id: 5,
        pergunta: "Qual é a função de um SGBD numa arquitetura em três camadas?",
        opcoes: [
            "Desenhar a interface gráfica",
            "Armazenar, consultar e gerir os dados",
            "Substituir o protocolo HTTP",
            "Criar folhas de estilo"
        ],
        correta: 1,
        explicacao:
            "O SGBD gere os dados e permite executar operações sobre a base de dados."
    },
    {
        id: 6,
        pergunta: "Qual é o formato frequentemente utilizado na troca de dados através de REST APIs?",
        opcoes: [
            "MP3",
            "PNG",
            "JSON",
            "EXE"
        ],
        correta: 2,
        explicacao:
            "JSON é um formato textual muito utilizado na troca de dados entre aplicações."
    },
    {
        id: 7,
        pergunta: "O que significa uma resposta HTTP 200 OK?",
        opcoes: [
            "O pedido foi processado com sucesso",
            "O servidor está desligado",
            "O recurso não existe",
            "O pedido foi rejeitado por falta de autenticação"
        ],
        correta: 0,
        explicacao:
            "O código HTTP 200 indica que o pedido foi bem-sucedido."
    },
    {
        id: 8,
        pergunta: "Que código HTTP indica que o recurso solicitado não foi encontrado?",
        opcoes: [
            "200",
            "201",
            "500",
            "404"
        ],
        correta: 3,
        explicacao:
            "HTTP 404 Not Found indica que o recurso solicitado não foi encontrado."
    },
    {
        id: 9,
        pergunta: "Onde devem ficar as credenciais de acesso a uma base de dados numa aplicação Web convencional?",
        opcoes: [
            "No código React enviado ao navegador",
            "No backend, protegidas e fora do código público",
            "No ficheiro CSS",
            "No endereço URL"
        ],
        correta: 1,
        explicacao:
            "As credenciais devem permanecer no servidor e não devem ser expostas ao frontend."
    },
    {
        id: 10,
        pergunta: "Qual é a sequência correta para consultar produtos numa aplicação Full Stack?",
        opcoes: [
            "Base de dados → CSS → HTML",
            "Frontend → Base de dados → Backend",
            "Frontend → API/Backend → Base de dados",
            "Backend → Frontend → Sistema operativo"
        ],
        correta: 2,
        explicacao:
            "O frontend envia um pedido à API, o backend processa-o e comunica com a base de dados."
    }
];

export default questionarioArquitetura;