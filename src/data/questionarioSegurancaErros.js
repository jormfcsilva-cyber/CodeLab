const questionarioSegurancaErros = [
    {
        id: 1,
        pergunta: "Qual é a principal finalidade das consultas SQL parametrizadas?",
        opcoes: [
            "Aumentar o tamanho da base de dados",
            "Separar as instruções SQL dos valores introduzidos",
            "Eliminar a necessidade de um SGBD",
            "Substituir todas as operações SELECT"
        ],
        correta: 1,
        explicacao: "As consultas parametrizadas separam o código SQL dos dados, ajudando a prevenir ataques de SQL Injection."
    },
    {
        id: 2,
        pergunta: "Onde devem ser validados os dados introduzidos pelo utilizador?",
        opcoes: [
            "Apenas no frontend",
            "Apenas na interface gráfica",
            "No frontend e obrigatoriamente no backend",
            "Apenas depois de serem armazenados"
        ],
        correta: 2,
        explicacao: "A validação no frontend melhora a experiência do utilizador, mas a validação no backend é indispensável para a segurança."
    },
    {
        id: 3,
        pergunta: "O que significa autenticação?",
        opcoes: [
            "Verificar a identidade de um utilizador",
            "Eliminar um utilizador",
            "Definir a estrutura de uma tabela",
            "Atribuir permissões a uma tabela"
        ],
        correta: 0,
        explicacao: "A autenticação permite confirmar a identidade de um utilizador."
    },
    {
        id: 4,
        pergunta: "Qual é a finalidade da autorização?",
        opcoes: [
            "Criar uma palavra-passe",
            "Estabelecer uma ligação à Internet",
            "Identificar erros de sintaxe",
            "Determinar os recursos e operações permitidos"
        ],
        correta: 3,
        explicacao: "A autorização verifica se um utilizador tem permissões para aceder a um recurso ou executar uma operação."
    },
    {
        id: 5,
        pergunta: "Qual é a função do bloco catch?",
        opcoes: [
            "Executar sempre antes do bloco try",
            "Capturar e tratar exceções",
            "Criar uma base de dados",
            "Impedir a execução de funções"
        ],
        correta: 1,
        explicacao: "O bloco catch permite tratar exceções ocorridas durante a execução do código protegido pelo bloco try."
    },
    {
        id: 6,
        pergunta: "Qual é a finalidade habitual do bloco finally?",
        opcoes: [
            "Executar apenas quando existe um erro",
            "Ignorar todas as exceções",
            "Executar tarefas de finalização e libertação de recursos",
            "Substituir o bloco catch"
        ],
        correta: 2,
        explicacao: "O bloco finally permite executar tarefas de finalização, como fechar ficheiros ou ligações, mesmo quando ocorre uma exceção."
    },
    {
        id: 7,
        pergunta: "Qual é o nível de log adequado para registar uma falha na ligação à base de dados?",
        opcoes: [
            "ERROR",
            "INFO",
            "SUCCESS",
            "SELECT"
        ],
        correta: 0,
        explicacao: "O nível ERROR é utilizado para registar erros que afetam a execução normal da aplicação."
    },
    {
        id: 8,
        pergunta: "Onde devem permanecer as credenciais de acesso a uma base de dados numa aplicação Web Full Stack?",
        opcoes: [
            "No código React",
            "Num ficheiro JavaScript público",
            "No README do GitHub",
            "No servidor, através de configuração protegida"
        ],
        correta: 3,
        explicacao: "As credenciais devem permanecer no backend e nunca ser disponibilizadas no código enviado ao navegador."
    },
    {
        id: 9,
        pergunta: "Qual é o código HTTP adequado quando um utilizador autenticado não tem permissão para executar uma operação?",
        opcoes: [
            "200 OK",
            "403 Forbidden",
            "201 Created",
            "404 Not Found"
        ],
        correta: 1,
        explicacao: "O código 403 indica que o servidor compreendeu o pedido, mas não permite a operação."
    },
    {
        id: 10,
        pergunta: "Qual destas práticas contribui para uma PAP mais segura e robusta?",
        opcoes: [
            "Guardar palavras-passe em texto simples",
            "Ignorar os erros durante a execução",
            "Validar dados, tratar exceções e utilizar consultas parametrizadas",
            "Disponibilizar as credenciais no GitHub"
        ],
        correta: 2,
        explicacao: "A combinação de validação, tratamento de exceções, consultas parametrizadas e proteção de credenciais melhora a segurança e a fiabilidade da aplicação."
    }
];

export default questionarioSegurancaErros;