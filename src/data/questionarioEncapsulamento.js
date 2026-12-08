const questionarioEncapsulamento = [
    {
        id: 1,
        pergunta: "Qual é a principal finalidade do encapsulamento?",
        opcoes: [
            "Criar várias classes com o mesmo nome.",
            "Eliminar os métodos dos objetos.",
            "Proteger os dados e controlar o acesso aos atributos.",
            "Substituir todos os atributos por variáveis globais."
        ],
        correta: 2,
        explicacao:
            "O encapsulamento protege o estado interno dos objetos e permite controlar o acesso aos seus dados."
    },
    {
        id: 2,
        pergunta: "Qual é o símbolo utilizado em UML para representar um atributo privado?",
        opcoes: [
            "-",
            "+",
            "*",
            "="
        ],
        correta: 0,
        explicacao:
            "Em UML, o símbolo - representa visibilidade privada e o símbolo + representa visibilidade pública."
    },
    {
        id: 3,
        pergunta: "Como se declara um campo privado em JavaScript?",
        opcoes: [
            "public saldo",
            "this.saldo",
            "var saldo",
            "#saldo"
        ],
        correta: 3,
        explicacao:
            "Em JavaScript, o prefixo # identifica um campo privado de uma classe."
    },
    {
        id: 4,
        pergunta: "Qual é a forma habitual de representar um atributo privado em Python através de name mangling?",
        opcoes: [
            "self.#saldo",
            "self.__saldo",
            "self.public.saldo",
            "self.saldo"
        ],
        correta: 1,
        explicacao:
            "O prefixo __ ativa o mecanismo de name mangling, dificultando o acesso direto ao atributo."
    },
    {
        id: 5,
        pergunta: "O que pode acontecer quando um atributo saldo é público?",
        opcoes: [
            "O saldo pode ser alterado diretamente sem validação.",
            "O saldo fica automaticamente protegido.",
            "A classe deixa de poder criar objetos.",
            "O saldo deixa de poder ser consultado."
        ],
        correta: 0,
        explicacao:
            "Um atributo público pode ser alterado diretamente, contornando as regras definidas nos métodos."
    },
    {
        id: 6,
        pergunta: "Como devemos consultar o saldo de uma ContaEncapsulada?",
        opcoes: [
            "conta.#saldo",
            "conta.saldo = 0",
            "conta.consultarSaldo()",
            "conta.#validarValor()"
        ],
        correta: 2,
        explicacao:
            "O método público consultarSaldo() permite obter o saldo sem aceder diretamente ao campo privado."
    },
    {
        id: 7,
        pergunta: "O que acontece ao tentar utilizar conta.#saldo fora da classe em JavaScript?",
        opcoes: [
            "O saldo é apresentado normalmente.",
            "O atributo torna-se público.",
            "O saldo passa automaticamente para zero.",
            "Ocorre um erro de sintaxe."
        ],
        correta: 3,
        explicacao:
            "Os campos privados declarados com # não podem ser referenciados diretamente fora da classe que os declara."
    },
    {
        id: 8,
        pergunta: "Qual é a vantagem de utilizar o método levantar(valor)?",
        opcoes: [
            "Permite eliminar a classe.",
            "Permite validar a operação antes de alterar o saldo.",
            "Permite ignorar todas as regras da conta.",
            "Transforma o saldo num atributo público."
        ],
        correta: 1,
        explicacao:
            "O método pode verificar se o valor é válido e se existe saldo suficiente antes de executar a operação."
    },
    {
        id: 9,
        pergunta: "Por que razão o método validarValor() pode ser privado?",
        opcoes: [
            "Porque constitui uma operação interna da classe.",
            "Porque não pode ser utilizado por outros métodos da classe.",
            "Porque todos os métodos devem ser privados.",
            "Porque não recebe parâmetros."
        ],
        correta: 0,
        explicacao:
            "Os métodos privados permitem esconder detalhes internos da implementação que não precisam de estar acessíveis ao exterior."
    },
    {
        id: 10,
        pergunta: "Qual é uma vantagem do encapsulamento num projeto PAP?",
        opcoes: [
            "Eliminar a necessidade de testes.",
            "Impedir a utilização de bases de dados.",
            "Melhorar a consistência, manutenção e organização do código.",
            "Permitir que qualquer componente altere diretamente todos os dados."
        ],
        correta: 2,
        explicacao:
            "O encapsulamento contribui para aplicações mais organizadas, robustas e fáceis de manter."
    }
];

export default questionarioEncapsulamento;