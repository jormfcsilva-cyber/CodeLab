const questionarioPolimorfismo = [
    {
        id: 1,
        pergunta: "O que significa polimorfismo na Programação Orientada a Objetos?",
        opcoes: [
            "Criar apenas uma instância de cada classe.",
            "Permitir diferentes comportamentos através de uma interface comum.",
            "Transformar todos os atributos em privados.",
            "Impedir a reutilização de métodos."
        ],
        correta: 1,
        explicacao:
            "O polimorfismo permite que objetos diferentes respondam à mesma operação com comportamentos específicos."
    },
    {
        id: 2,
        pergunta: "O que significa overriding?",
        opcoes: [
            "Eliminar uma superclasse.",
            "Criar uma variável global.",
            "Redefinir um método herdado numa subclasse.",
            "Impedir a criação de objetos."
        ],
        correta: 2,
        explicacao:
            "Overriding consiste em redefinir numa subclasse um método disponibilizado pela superclasse."
    },
    {
        id: 3,
        pergunta: "No simulador de Polimorfismo, qual é o método comum aos três veículos?",
        opcoes: [
            "ligar()",
            "carregar()",
            "abrirBagageira()",
            "verificarCilindrada()"
        ],
        correta: 0,
        explicacao:
            "O método ligar() é redefinido nas diferentes subclasses, permitindo comportamentos específicos."
    },
    {
        id: 4,
        pergunta: "O que determina a implementação executada numa chamada polimórfica?",
        opcoes: [
            "A posição do objeto no array.",
            "O nome da variável.",
            "A ordem alfabética das classes.",
            "O objeto que recebe a chamada."
        ],
        correta: 3,
        explicacao:
            "A implementação do método é determinada dinamicamente pelo objeto que recebe a chamada."
    },
    {
        id: 5,
        pergunta: "Qual é uma vantagem do polimorfismo?",
        opcoes: [
            "Obrigar à utilização de variáveis globais.",
            "Reduzir a necessidade de estruturas condicionais para selecionar comportamentos.",
            "Impedir a criação de novas subclasses.",
            "Eliminar todos os métodos herdados."
        ],
        correta: 1,
        explicacao:
            "O polimorfismo permite delegar o comportamento nos próprios objetos, reduzindo condicionais desnecessárias."
    },
    {
        id: 6,
        pergunta: "O que acontece quando executamos frota.forEach(veiculo => veiculo.ligar())?",
        opcoes: [
            "É executado apenas o método do primeiro veículo.",
            "Todos os veículos são convertidos na mesma classe.",
            "Cada veículo executa a sua implementação do método ligar().",
            "O array é eliminado."
        ],
        correta: 2,
        explicacao:
            "A estrutura de repetição percorre os objetos e cada um executa a implementação do método que lhe corresponde."
    },
    {
        id: 7,
        pergunta: "Como se designa a seleção da implementação de um método em tempo de execução?",
        opcoes: [
            "Despacho dinâmico.",
            "Encapsulamento estático.",
            "Instanciação múltipla.",
            "Validação de atributos."
        ],
        correta: 0,
        explicacao:
            "O despacho dinâmico permite selecionar a implementação adequada de um método durante a execução."
    },
    {
        id: 8,
        pergunta: "Qual é a diferença entre herança e polimorfismo?",
        opcoes: [
            "São conceitos completamente equivalentes.",
            "A herança impede a redefinição de métodos.",
            "O polimorfismo impede a reutilização de código.",
            "A herança permite reutilizar características e o polimorfismo permite diferentes comportamentos através de uma interface comum."
        ],
        correta: 3,
        explicacao:
            "Embora relacionados, a herança e o polimorfismo representam conceitos distintos da POO."
    },
    {
        id: 9,
        pergunta: "Num jogo, qual seria um exemplo de polimorfismo?",
        opcoes: [
            "Todas as personagens terem obrigatoriamente o mesmo nome.",
            "Guerreiros, magos e arqueiros implementarem o método atacar() de formas diferentes.",
            "Eliminar todas as classes de personagens.",
            "Utilizar apenas uma variável para representar o jogo."
        ],
        correta: 1,
        explicacao:
            "Cada tipo de personagem pode implementar o método atacar() de acordo com as suas características."
    },
    {
        id: 10,
        pergunta: "Qual é uma vantagem do polimorfismo no desenvolvimento de uma PAP?",
        opcoes: [
            "Eliminar a necessidade de testar o software.",
            "Impedir futuras alterações ao projeto.",
            "Facilitar a extensão do software através de novos comportamentos.",
            "Substituir todas as classes por estruturas condicionais."
        ],
        correta: 2,
        explicacao:
            "O polimorfismo facilita a extensão e manutenção do software, permitindo acrescentar novos comportamentos com menos alterações ao código existente."
    }
];

export default questionarioPolimorfismo;