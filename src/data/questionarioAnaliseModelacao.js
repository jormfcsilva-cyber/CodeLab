const questionarioAnaliseModelacao = [

    {
        id: 1,
        pergunta: "Qual é o principal objetivo da análise de requisitos?",
        opcoes: [
            "Escolher as cores da aplicação",
            "Identificar as necessidades e funcionalidades do sistema",
            "Instalar o sistema operativo",
            "Publicar imediatamente a aplicação"
        ],
        correta: 1,
        explicacao: "A análise de requisitos permite identificar o que o sistema deve fazer e quais as condições que deve respeitar."
    },

    {
        id: 2,
        pergunta: "Qual dos seguintes exemplos representa um requisito funcional?",
        opcoes: [
            "A aplicação deve ser segura",
            "A aplicação deve responder rapidamente",
            "A aplicação deve permitir registar clientes",
            "A aplicação deve ser fácil de utilizar"
        ],
        correta: 2,
        explicacao: "Um requisito funcional descreve uma funcionalidade que o sistema deve disponibilizar."
    },

    {
        id: 3,
        pergunta: "Qual dos seguintes exemplos representa um requisito não funcional?",
        opcoes: [
            "O sistema deve responder em menos de dois segundos",
            "Registar uma venda",
            "Eliminar um produto",
            "Consultar clientes"
        ],
        correta: 0,
        explicacao: "Os requisitos não funcionais descrevem características de qualidade, como desempenho, segurança e usabilidade."
    },

    {
        id: 4,
        pergunta: "O que representa um ator num diagrama de casos de utilização?",
        opcoes: [
            "Uma tabela da base de dados",
            "Uma variável",
            "Uma função JavaScript",
            "Uma entidade externa que interage com o sistema"
        ],
        correta: 3,
        explicacao: "Um ator representa um papel desempenhado por um utilizador ou outro sistema que interage com a aplicação."
    },

    {
        id: 5,
        pergunta: "O que descreve um caso de utilização?",
        opcoes: [
            "A estrutura física do computador",
            "Uma interação com o sistema para atingir um objetivo",
            "O endereço IP do servidor",
            "O tipo de processador utilizado"
        ],
        correta: 1,
        explicacao: "Um caso de utilização descreve uma interação entre atores e o sistema, orientada para um determinado objetivo."
    },

    {
        id: 6,
        pergunta: "O que significa UML?",
        opcoes: [
            "Universal Machine Language",
            "User Management Library",
            "Unified Modeling Language",
            "Unified MySQL Language"
        ],
        correta: 2,
        explicacao: "UML é uma linguagem normalizada de modelação utilizada para representar diferentes aspetos dos sistemas de software."
    },

    {
        id: 7,
        pergunta: "O que representa uma entidade num modelo de dados?",
        opcoes: [
            "Um objeto ou conceito relevante sobre o qual se pretende guardar informação",
            "Uma instrução de repetição",
            "Uma folha de estilos CSS",
            "Um botão da interface"
        ],
        correta: 0,
        explicacao: "Uma entidade representa um conceito relevante para o sistema, como Cliente, Produto ou Venda."
    },

    {
        id: 8,
        pergunta: "Qual é a finalidade de uma chave primária?",
        opcoes: [
            "Ordenar automaticamente os registos",
            "Encriptar todos os dados",
            "Definir a cor da tabela",
            "Identificar inequivocamente cada registo"
        ],
        correta: 3,
        explicacao: "Uma chave primária identifica de forma única cada registo de uma tabela."
    },

    {
        id: 9,
        pergunta: "Qual é a finalidade de uma chave estrangeira?",
        opcoes: [
            "Eliminar automaticamente todos os registos",
            "Referenciar uma chave de outra tabela ou da própria tabela",
            "Substituir todos os atributos",
            "Criar uma interface gráfica"
        ],
        correta: 1,
        explicacao: "Uma chave estrangeira permite estabelecer referências entre registos e contribuir para a integridade referencial."
    },

    {
        id: 10,
        pergunta: "Um cliente pode efetuar várias vendas e cada venda pertence a um cliente. Qual é a cardinalidade Cliente–Venda?",
        opcoes: [
            "1:1",
            "N:M",
            "1:N",
            "N:N:N"
        ],
        correta: 2,
        explicacao: "A associação é de um para muitos: um cliente pode estar associado a várias vendas."
    },

    {
        id: 11,
        pergunta: "Como se implementa normalmente um relacionamento N:M numa base de dados relacional?",
        opcoes: [
            "Através de uma tabela associativa",
            "Eliminando uma das entidades",
            "Utilizando apenas uma variável",
            "Duplicando toda a base de dados"
        ],
        correta: 0,
        explicacao: "Uma tabela associativa permite representar a relação muitos para muitos através de chaves estrangeiras."
    },

    {
        id: 12,
        pergunta: "Qual é a principal finalidade da prototipagem de interfaces?",
        opcoes: [
            "Substituir os testes da aplicação",
            "Eliminar a necessidade de requisitos",
            "Publicar automaticamente o projeto",
            "Planear e validar a interação com o utilizador antes da implementação definitiva"
        ],
        correta: 3,
        explicacao: "A prototipagem ajuda a antecipar problemas de navegação, organização e usabilidade."
    },

    {
        id: 13,
        pergunta: "Qual é a vantagem de associar requisitos aos casos de utilização?",
        opcoes: [
            "Aumentar o tamanho da aplicação",
            "Melhorar a rastreabilidade e verificar a cobertura dos requisitos",
            "Eliminar os atores",
            "Substituir a base de dados"
        ],
        correta: 1,
        explicacao: "A rastreabilidade permite relacionar as necessidades identificadas com as funcionalidades modeladas e posteriormente implementadas."
    },

    {
        id: 14,
        pergunta: "Qual é o formato mais adequado para exportar os dados do Modeling Lab e continuar o projeto noutro computador?",
        opcoes: [
            "PNG",
            "SVG",
            "JSON",
            "PDF"
        ],
        correta: 2,
        explicacao: "O JSON conserva os dados estruturados do modelo e permite a sua posterior importação no CodeLab."
    },

    {
        id: 15,
        pergunta: "Qual é a sequência mais adequada para desenvolver um projeto de software?",
        opcoes: [
            "Analisar, modelar, implementar, testar e documentar, revendo as etapas quando necessário",
            "Programar sem definir objetivos",
            "Publicar antes de testar",
            "Elaborar apenas a apresentação final"
        ],
        correta: 0,
        explicacao: "O desenvolvimento deve ser organizado e iterativo, permitindo rever requisitos, modelos e implementação ao longo do projeto."
    }

];

export default questionarioAnaliseModelacao;