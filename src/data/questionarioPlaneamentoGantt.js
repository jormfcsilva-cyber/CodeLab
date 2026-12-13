
const questionarioPlaneamentoGantt = [
    {
        id: 1,
        pergunta: "Qual é a principal finalidade do planeamento de um projeto?",
        opcoes: [
            "Eliminar a necessidade de realizar testes.",
            "Organizar tarefas, recursos e prazos.",
            "Substituir a programação.",
            "Aumentar o número de funcionalidades."
        ],
        correta: 1,
        explicacao: "O planeamento permite organizar tarefas, estabelecer prioridades, gerir recursos e acompanhar os prazos."
    },
    {
        id: 2,
        pergunta: "O que representa um diagrama de Gantt?",
        opcoes: [
            "A estrutura de uma base de dados.",
            "Os relacionamentos entre classes.",
            "As tarefas de um projeto ao longo do tempo.",
            "O código-fonte de uma aplicação."
        ],
        correta: 2,
        explicacao: "O diagrama de Gantt representa graficamente a distribuição temporal das tarefas de um projeto."
    },
    {
        id: 3,
        pergunta: "Que informação é essencial para representar uma tarefa num diagrama de Gantt?",
        opcoes: [
            "Designação, data de início e data de fim.",
            "Nome do programador e linguagem utilizada.",
            "Número de linhas de código.",
            "Endereço IP do computador."
        ],
        correta: 0,
        explicacao: "A identificação da tarefa e as suas datas permitem representá-la ao longo do calendário."
    },
    {
        id: 4,
        pergunta: "O que significa uma tarefa com 100% de execução?",
        opcoes: [
            "Ainda não foi iniciada.",
            "Está atrasada.",
            "Foi cancelada.",
            "Está concluída."
        ],
        correta: 3,
        explicacao: "Uma percentagem de execução de 100% indica que a tarefa está concluída."
    },
    {
        id: 5,
        pergunta: "Quando deve ser atualizado o planeamento da PAP?",
        opcoes: [
            "Apenas na apresentação final.",
            "Regularmente, durante o desenvolvimento.",
            "Apenas antes de iniciar a programação.",
            "Nunca, depois de aprovado."
        ],
        correta: 1,
        explicacao: "O planeamento é um instrumento dinâmico que deve acompanhar a evolução real do projeto."
    },
    {
        id: 6,
        pergunta: "Uma tarefa cuja data de fim já passou e que apresenta 50% de execução encontra-se:",
        opcoes: [
            "Concluída.",
            "Por iniciar.",
            "Atrasada.",
            "Cancelada automaticamente."
        ],
        correta: 2,
        explicacao: "Uma tarefa está atrasada quando ultrapassa a data prevista de conclusão sem estar terminada."
    },
    {
        id: 7,
        pergunta: "Qual é uma das vantagens de dividir um projeto em tarefas menores?",
        opcoes: [
            "Facilitar a organização e o acompanhamento do trabalho.",
            "Eliminar todos os riscos do projeto.",
            "Evitar a documentação.",
            "Impedir alterações ao planeamento."
        ],
        correta: 0,
        explicacao: "A divisão em tarefas menores facilita a estimativa de prazos, a organização e o controlo da execução."
    },
    {
        id: 8,
        pergunta: "Podem existir tarefas simultâneas num diagrama de Gantt?",
        opcoes: [
            "Não, todas têm de ser sequenciais.",
            "Apenas em projetos de bases de dados.",
            "Apenas quando estão concluídas.",
            "Sim, quando as tarefas podem decorrer em paralelo."
        ],
        correta: 3,
        explicacao: "Algumas atividades, como a implementação e a documentação, podem decorrer em simultâneo."
    },
    {
        id: 9,
        pergunta: "O que representa uma dependência entre duas tarefas?",
        opcoes: [
            "As tarefas têm obrigatoriamente a mesma duração.",
            "A execução de uma tarefa está condicionada por outra.",
            "As tarefas pertencem a projetos diferentes.",
            "As tarefas têm a mesma percentagem de execução."
        ],
        correta: 1,
        explicacao: "Uma dependência indica que o início ou a conclusão de uma tarefa pode depender de outra."
    },
    {
        id: 10,
        pergunta: "Uma tarefa começa no dia 10 e termina no dia 14 do mesmo mês. Considerando dias de calendário e incluindo ambas as datas, qual é a sua duração?",
        opcoes: [
            "3 dias.",
            "4 dias.",
            "5 dias.",
            "6 dias."
        ],
        correta: 2,
        explicacao: "A duração inclusiva é calculada pela diferença entre as datas, acrescida de um dia: 14 - 10 + 1 = 5."
    },
    {
        id: 11,
        pergunta: "Num cálculo não ponderado, três tarefas apresentam 100%, 50% e 0% de execução. Qual é o progresso médio?",
        opcoes: [
            "50%.",
            "75%.",
            "33%.",
            "100%."
        ],
        correta: 0,
        explicacao: "A média aritmética das percentagens é (100 + 50 + 0) / 3 = 50%. Este cálculo não considera diferenças de duração ou esforço."
    },
    {
        id: 12,
        pergunta: "Qual é a vantagem de exportar o planeamento do CodeLab em formato JSON?",
        opcoes: [
            "Executar automaticamente todas as tarefas.",
            "Publicar automaticamente a PAP no GitHub.",
            "Eliminar as tarefas atrasadas.",
            "Criar uma cópia que pode ser posteriormente importada."
        ],
        correta: 3,
        explicacao: "O formato JSON permite guardar os dados estruturados do planeamento e recuperá-los através da importação."
    },
    {
        id: 13,
        pergunta: "Qual é a finalidade da exportação do diagrama de Gantt para Excel ou PDF?",
        opcoes: [
            "Substituir o desenvolvimento da aplicação.",
            "Facilitar a consulta, apresentação e entrega do planeamento.",
            "Concluir automaticamente o projeto.",
            "Alterar a calendarização oficial da escola."
        ],
        correta: 1,
        explicacao: "A exportação permite consultar, documentar, apresentar e partilhar o planeamento do projeto."
    },
    {
        id: 14,
        pergunta: "O que deve fazer um aluno quando identifica um atraso no desenvolvimento da PAP?",
        opcoes: [
            "Eliminar a tarefa do planeamento.",
            "Alterar a percentagem para 100%.",
            "Analisar as causas e ajustar o planeamento.",
            "Ignorar o atraso até à apresentação final."
        ],
        correta: 2,
        explicacao: "Os atrasos devem ser analisados para permitir a redefinição de prioridades, recursos e prazos."
    },
    {
        id: 15,
        pergunta: "Que princípio deve orientar o planeamento da PAP?",
        opcoes: [
            "Definir objetivos realistas e respeitar a calendarização oficial da escola.",
            "Concentrar todo o trabalho na última semana.",
            "Realizar os testes apenas depois da defesa.",
            "Manter o planeamento inicial independentemente da evolução do projeto."
        ],
        correta: 0,
        explicacao: "O planeamento deve ser realista, atualizado e compatível com os prazos oficiais da PAP."
    }
];

export default questionarioPlaneamentoGantt;
