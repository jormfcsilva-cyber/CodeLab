# 💻 CodeLab — Da Programação à PAP

**Aprender. Programar. Criar.**

![Versão](https://img.shields.io/badge/versão-1.0.0-247650)
![React](https://img.shields.io/badge/React-JSX-61DAFB)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E)
![Vite](https://img.shields.io/badge/Vite-Build-646CFF)
![Estado](https://img.shields.io/badge/estado-em%20evolução-247650)

## 📖 Apresentação

O **CodeLab** é uma plataforma educativa desenvolvida em React JS no âmbito da formação React JS da ANPRI, destinada principalmente aos alunos dos cursos profissionais de Informática.

Pretende consolidar conhecimentos de programação, promover a aprendizagem autónoma e apoiar o desenvolvimento da Prova de Aptidão Profissional (PAP).

Cada tema segue quatro momentos de aprendizagem:

1. **Aprender** — conceitos fundamentais.
2. **Compreender** — exemplos de código, nomeadamente em Python.
3. **Experimentar** — simuladores e atividades interativas em React e JavaScript.
4. **Avaliar conhecimentos** — questionários com feedback.

## 🎯 Objetivos

- Promover a aprendizagem autónoma e experimental.
- Relacionar os conceitos de programação com projetos reais e com a PAP.
- Estimular a resolução de problemas e a validação de dados.
- Aplicar componentes reutilizáveis, props, hooks, eventos e navegação em React.

## 📚 Conteúdos disponíveis — v1.0.0

| Programação | Programação Orientada a Objetos |
| --- | --- |
| Algoritmos | Classes e objetos |
| Variáveis e tipos de dados | Atributos e métodos |
| Estruturas de decisão | Encapsulamento |
| Estruturas de repetição | Herança |
| Funções | Polimorfismo |
| Arrays e listas | Aplicação prática da POO |

A versão disponibiliza **12 temas e 12 questionários**, fluxogramas interativos, visualização de arrays, Bubble Sort passo a passo, simuladores de contas bancárias, diagramas de classes e atividades de herança e polimorfismo.

## 🛒 CodeLab Shop

Miniprojeto integrador dos conceitos de POO, baseado na gestão de produtos e vendas:

- Catálogo de eletrónica, roupa e livros.
- Criação de produtos com formulário dinâmico e validação.
- Cálculo polimórfico de descontos.
- Venda de unidades e reposição de stock.
- Eliminação com confirmação.
- Indicadores e histórico de vendas durante a sessão.

O CodeLab Shop é um simulador pedagógico, sem persistência de dados nesta versão.

## 🛠️ Tecnologias

| Tecnologia | Finalidade |
| --- | --- |
| React / JSX | Componentes e interface interativa |
| JavaScript | Lógica, classes e manipulação de dados |
| Vite | Desenvolvimento e compilação |
| React Bootstrap / Bootstrap | Interface responsiva |
| React Router DOM | Navegação entre páginas |
| React Icons | Iconografia |
| Node.js / npm | Ambiente e gestão de dependências |

## 📁 Organização do código

```text
src/
├── pages/          # Páginas e conteúdos de aprendizagem
├── components/     # Componentes e simuladores reutilizáveis
├── data/           # Temas e questionários
├── utils/          # Funções e classes de domínio
├── App.jsx         # Rotas da aplicação
├── main.jsx        # Inicialização
└── index.css       # Estilos globais
```

## 🚀 Instalação e execução

### Pré-requisitos

- Node.js e npm compatíveis com a versão de Vite declarada no projeto.
- Visual Studio Code (recomendado).

Descarregar ou clonar o repositório e abrir a pasta que contém o ficheiro `package.json`.

### Desenvolvimento — Windows / PowerShell

```powershell
npm.cmd ci
npm.cmd run dev
```

Abrir o endereço indicado pelo Vite, habitualmente `http://localhost:5173/`.

### Compilação e pré-visualização de produção

```powershell
npm.cmd run build
npm.cmd run preview
```

Abrir o endereço indicado, habitualmente `http://localhost:4173/`.

Em ambientes onde o comando `npm` funciona diretamente, pode utilizar-se `npm` em vez de `npm.cmd`. Para terminar o servidor, utilizar `Ctrl+C`.

A versão atual funciona no cliente, sem necessidade de configurar uma base de dados ou API externa.

## ✅ Testes e validação

Foram realizados testes funcionais manuais de navegação, simuladores, questionários, validação de operações e CodeLab Shop. A compilação de produção e a respetiva pré-visualização foram concluídas com sucesso.

O Vite apresentou um aviso relativo à dimensão do bundle JavaScript, sem impedir a compilação. A otimização por carregamento de módulos a pedido está prevista para uma versão futura.

## 🗺️ Plano de evolução

- [x] Interface e navegação
- [x] Módulo Programação
- [x] Módulo Programação Orientada a Objetos
- [x] Simuladores e questionários dos módulos implementados
- [x] CodeLab Shop
- [ ] Bases de dados — modelação, diagramas ER e SQL
- [ ] Ligação a bases de dados — CRUD e REST APIs
- [ ] Desafios interativos
- [ ] Laboratório PAP
- [ ] Registo persistente do progresso individual
- [ ] Otimização e publicação web

## 📄 Documentação

O projeto dispõe de um documento descritivo da versão 1.0.0, com enquadramento, arquitetura, funcionalidades, testes, planeamento e galeria de 16 figuras, bem como um diagrama de Gantt 
atualizado.

## 📸 Galeria de imagens

### Página inicial do CodeLab

![Página inicial](docs/imagens/01-Inicio.png)

### Programação — Bubble Sort

![Bubble Sort](docs/imagens/04-BubbleSort.png)

### POO — Encapsulamento

![Encapsulamento](docs/imagens/06-Encapsulamento.png)

### POO — Herança

![Herança](docs/imagens/07-Heranca.png)

### CodeLab Shop — Aplicação prática da POO

![CodeLab Shop](docs/imagens/11-CodeLabShop.png)

### Ambiente de desenvolvimento — Visual Studio Code

![Visual Studio Code](docs/imagens/16-VSCode.png)

## 📄 Documentação

[Consultar o documento descritivo do projeto (PDF)](docs/CodeLab_Documento_Descritivo_v1.0.0.pdf)


## 👨‍💻 Autor

**Jorge Costa e Silva** — Professor de Informática

Projeto desenvolvido no âmbito da formação React JS — ANPRI, dezembro de 2026.

O CodeLab pretende continuar a evoluir como recurso educativo de apoio à aprendizagem e à PAP.

---

**CodeLab — Aprender. Programar. Criar.**
