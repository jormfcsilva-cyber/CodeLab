export default [
  {
    "id": 1,
    "titulo": "Criar um repositório",
    "passos": [
      "Carrega CodeLab Shop (confirma a substituição apenas se não tiveres trabalho a preservar).",
      "Executa git status; confirma os cinco ficheiros iniciais.",
      "Executa git add . e confirma cinco ficheiros preparados.",
      "Cria o commit: Criar estrutura inicial do projeto. Consulta a versão em Commits."
    ]
  },
  {
    "id": 2,
    "titulo": "Desenvolver uma funcionalidade",
    "passos": [
      "Cria src/Produtos.jsx com o conteúdo: export default function Produtos() { return \"Produtos\"; }",
      "Prepara apenas esse ficheiro com git add.",
      "Cria o commit: Criar componente de gestão de produtos.",
      "Consulta git log e confirma dois commits."
    ]
  },
  {
    "id": 3,
    "titulo": "Compreender a Staging Area",
    "passos": [
      "Edita src/Produtos.jsx e prepara a alteração.",
      "Edita novamente o ficheiro sem repetir git add.",
      "Confirma que a versão preparada é independente da edição posterior. Retira da Staging Area e prepara novamente.",
      "Cria um commit com a versão final; confirma que não existem alterações pendentes."
    ]
  },
  {
    "id": 4,
    "titulo": "Branches e Merge",
    "passos": [
      "Cria o ramo desenvolvimento com git switch -c.",
      "Cria src/Clientes.jsx com conteúdo de teste e faz add e commit.",
      "Muda para main e confirma que Clientes.jsx não existe nesse ramo. Regressa a desenvolvimento e confirma que reaparece.",
      "Regressa a main e seleciona desenvolvimento como origem do merge. Confirma fast-forward e elimina o ramo integrado."
    ]
  },
  {
    "id": 5,
    "titulo": "Persistência",
    "passos": [
      "Clica em Guardar.",
      "Prime F5 e regressa ao Git Lab.",
      "Confirma os ficheiros, commits e ramo ativo."
    ]
  },
  {
    "id": 6,
    "titulo": "Remote Repository",
    "passos": [
      "Configura origin com https://github.com/codelab-aluno/CodeLab-Shop.git (endereço fictício). Executa git push.",
      "Simula um colaborador remoto criando src/Fornecedores.jsx com conteúdo de teste. Executa fetch e confirma que o ficheiro local não mudou.",
      "Executa pull e confirma a integração.",
      "Cria e regista localmente src/Relatorios.jsx; simula remotamente a criação de src/Vendas.jsx.",
      "Executa fetch; confirma divergência 1/1. Executa pull para integrar os ficheiros distintos (three-way merge). Executa push e confirma 0/0. Guarda."
    ]
  },
  {
    "id": 7,
    "titulo": "Deteção e resolução de conflitos",
    "passos": [
      "Com os repositórios sincronizados, edita README.md para conter # CodeLab Shop seguido de uma linha Versão do programador A. Faz add e commit, sem push.",
      "Simula um commit remoto no README.md com # CodeLab Shop seguido de uma linha Versão do programador B. Executa fetch e confirma 1/1.",
      "Executa pull; confirma aviso de conflito, sem alteração dos ficheiros. Consulta as versões original, local e remota.",
      "Seleciona Combinar manualmente; escreve # CodeLab Shop seguido das duas linhas de contribuição A e B.",
      "Clica em Concluir resolução e criar commit de Merge e confirma a operação. Consulta o README.md e o histórico; confirma as duas contribuições.",
      "Executa push; confirma 0/0. Guarda e prime F5."
    ]
  },
  {
    "id": 8,
    "titulo": "README.md e .gitignore",
    "passos": [
      "Edita README.md com título, objetivos, funcionalidades, tecnologias, instruções de instalação e autores. Faz add, commit e push.",
      "Consulta .gitignore: node_modules/, dist/, .env e *.log.",
      "Cria .env, node_modules/react/index.js, dist/index.html e erros.log com conteúdos fictícios. Confirma Ignorado e git add desativado.",
      "Cria src/Configuracao.jsx com // Configuração. Executa git add . e confirma que só este ficheiro entra na Staging Area.",
      "Executa git status; confirma que os ignorados não aparecem. Cria o commit: Adicionar componente de configuração. Consulta a versão e confirma que não contém os ignorados.",
      "Executa push; confirma 0/0. Guarda e prime F5; confirma a persistência."
    ]
  }
];
