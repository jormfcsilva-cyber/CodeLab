const questionarioRESTAPI = [
    {
        id: 1,
        pergunta: "Qual é a principal finalidade de uma API REST?",
        opcoes: [
            "Criar interfaces gráficas",
            "Permitir a comunicação entre aplicações",
            "Substituir as bases de dados",
            "Compilar programas"
        ],
        correta: 1,
        explicacao: "Uma API REST permite a comunicação entre aplicações através de uma interface baseada em recursos."
    },
    {
        id: 2,
        pergunta: "Qual dos seguintes métodos HTTP é utilizado para consultar recursos?",
        opcoes: [
            "POST",
            "DELETE",
            "GET",
            "PUT"
        ],
        correta: 2,
        explicacao: "O método GET permite obter a representação de um recurso sem solicitar a sua alteração."
    },
    {
        id: 3,
        pergunta: "Qual é o método HTTP normalmente utilizado para criar um novo produto?",
        opcoes: [
            "POST",
            "GET",
            "DELETE",
            "HEAD"
        ],
        correta: 0,
        explicacao: "POST é frequentemente utilizado para criar um novo recurso numa coleção."
    },
    {
        id: 4,
        pergunta: "O que representa o endpoint /api/produtos/5?",
        opcoes: [
            "Uma base de dados completa",
            "Uma instrução SQL",
            "Um ficheiro JavaScript",
            "O recurso produto com o identificador 5"
        ],
        correta: 3,
        explicacao: "O endpoint identifica um recurso específico, neste caso o produto com ID 5."
    },
    {
        id: 5,
        pergunta: "Qual é o significado do código HTTP 201 Created?",
        opcoes: [
            "O recurso não existe",
            "Um recurso foi criado com sucesso",
            "O servidor está indisponível",
            "O pedido contém erros"
        ],
        correta: 1,
        explicacao: "O código 201 indica que o pedido foi bem-sucedido e originou a criação de um recurso."
    },
    {
        id: 6,
        pergunta: "Qual é o formato frequentemente utilizado na troca de dados através de APIs REST?",
        opcoes: [
            "JPEG",
            "EXE",
            "JSON",
            "MP3"
        ],
        correta: 2,
        explicacao: "JSON é um formato textual muito utilizado para representar e trocar dados entre aplicações."
    },
    {
        id: 7,
        pergunta: "Que código HTTP indica que o recurso solicitado não foi encontrado?",
        opcoes: [
            "404",
            "200",
            "201",
            "204"
        ],
        correta: 0,
        explicacao: "404 Not Found indica que o recurso solicitado não foi encontrado."
    },
    {
        id: 8,
        pergunta: "Qual é a principal diferença entre PUT e PATCH?",
        opcoes: [
            "PUT consulta e PATCH elimina",
            "PUT utiliza SQL e PATCH utiliza HTML",
            "Não existe qualquer diferença",
            "PUT substitui a representação do recurso e PATCH permite alterações parciais"
        ],
        correta: 3,
        explicacao: "PUT é utilizado para substituir a representação de um recurso, enquanto PATCH permite aplicar modificações parciais."
    },
    {
        id: 9,
        pergunta: "Onde devem ser validados os dados recebidos por uma API real?",
        opcoes: [
            "Apenas na interface gráfica",
            "No servidor, mesmo que exista validação no cliente",
            "Apenas no navegador",
            "Não é necessário validar os dados"
        ],
        correta: 1,
        explicacao: "O servidor deve validar os dados recebidos, porque as validações do cliente podem ser contornadas."
    },
    {
        id: 10,
        pergunta: "Qual é uma vantagem da utilização de uma REST API numa PAP?",
        opcoes: [
            "Eliminar a necessidade de segurança",
            "Permitir o acesso direto às credenciais da base de dados",
            "Separar a interface gráfica da lógica de negócio e do acesso aos dados",
            "Impedir a utilização de aplicações móveis"
        ],
        correta: 2,
        explicacao: "Uma API permite separar responsabilidades e disponibilizar funcionalidades a diferentes aplicações clientes."
    }
];

export default questionarioRESTAPI;