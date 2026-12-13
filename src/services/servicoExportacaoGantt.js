import {
    obterPeriodoProjeto,
    obterEscalaMensal,
    calcularBarraGantt,
    calcularEstatisticas,
    calcularDuracao,
    obterEstado,
    formatarData,
    adicionarDias
} from "./servicoGantt";


const VERDE = "#247650";
const VERDE_CLARO = "#c5dfd1";
const VERMELHO = "#dc3545";


// Validar e ordenar tarefas

function prepararDados(planeamento) {

    if (!planeamento.tarefas.length) {
        throw new Error(
            "Adiciona tarefas antes de exportar."
        );
    }

    const tarefas = [
        ...planeamento.tarefas
    ].sort(
        (a, b) =>
            a.inicio.localeCompare(b.inicio)
    );

    return {
        nome: planeamento.nomeProjeto || "PAP",
        tarefas,
        periodo: obterPeriodoProjeto(tarefas),
        estatisticas: calcularEstatisticas(tarefas)
    };
}


// Preparar nome do ficheiro

function obterNomeFicheiro(nome) {

    return nome
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-zA-Z0-9_-]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 80) || "PAP";
}


// Descarregar ficheiro

function descarregarBlob(blob, nome) {

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = nome;

    document.body.appendChild(link);

    link.click();
    link.remove();

    setTimeout(
        () => URL.revokeObjectURL(url),
        1000
    );
}


// Ajustar texto à largura disponível

function ajustarTexto(ctx, texto, largura) {

    let resultado = String(texto);

    if (ctx.measureText(resultado).width <= largura) {
        return resultado;
    }

    while (
        resultado.length > 0 &&
        ctx.measureText(resultado + "…").width > largura
    ) {
        resultado = resultado.slice(0, -1);
    }

    return resultado + "…";
}


// Criar imagem do Gantt através de Canvas

export function criarCanvasGantt(planeamento) {

    const {
        nome,
        tarefas,
        periodo,
        estatisticas
    } = prepararDados(planeamento);

    const meses = obterEscalaMensal(periodo);

    const largura = 1600;
    const margem = 40;
    const larguraNome = 360;
    const larguraProgresso = 80;
    const alturaLinha = 42;

    const inicioX = margem + larguraNome;

    const larguraGrafico =
        largura -
        inicioX -
        larguraProgresso -
        margem;

    const inicioY = 160;

    const fimY =
        inicioY + tarefas.length * alturaLinha;

    const altura = fimY + 120;

    const canvas = document.createElement("canvas");

    canvas.width = largura;
    canvas.height = altura;

    const ctx = canvas.getContext("2d");

    if (!ctx) {
        throw new Error(
            "Não foi possível criar o diagrama."
        );
    }


    // Fundo

    ctx.fillStyle = "#ffffff";

    ctx.fillRect(
        0, 0, largura, altura
    );


    // Cabeçalho

    ctx.fillStyle = "#18543e";
    ctx.font = "bold 30px Arial";

    ctx.fillText(
        ajustarTexto(
            ctx,
            nome + " — Diagrama de Gantt",
            largura - margem * 2
        ),
        margem,
        45
    );

    ctx.font = "19px Arial";

    ctx.fillText(
        `${formatarData(periodo.inicio)} — ` +
        `${formatarData(periodo.fim)} | ` +
        `${periodo.duracao} dias`,
        margem,
        80
    );

    ctx.fillText(
        `${estatisticas.total} tarefas | ` +
        `Progresso global: ${estatisticas.progresso}%`,
        margem,
        110
    );


    // Cabeçalho das tarefas

    ctx.font = "bold 16px Arial";
    ctx.fillStyle = "#18543e";

    ctx.fillText(
        "Tarefa",
        margem,
        145
    );

    ctx.fillText(
        "Execução",
        inicioX + larguraGrafico + 8,
        145
    );


    // Escala temporal mensal

    meses.forEach((mes, indice) => {

        const x =
            inicioX +
            mes.esquerda / 100 * larguraGrafico;

        const w =
            mes.largura / 100 * larguraGrafico;

        ctx.fillStyle =
            indice % 2 === 0
                ? "#f0f5f2"
                : "#fafafa";

        ctx.fillRect(
            x,
            inicioY,
            w,
            fimY - inicioY
        );

        ctx.strokeStyle = "#d4ded8";

        ctx.beginPath();
        ctx.moveTo(x, 125);
        ctx.lineTo(x, fimY);
        ctx.stroke();

        ctx.fillStyle = "#18543e";
        ctx.font = "14px Arial";

        if (w >= 22) {
            ctx.fillText(
                ajustarTexto(
                    ctx,
                    mes.nome,
                    w - 6
                ),
                x + 3,
                145
            );
        }
    });


    // Representar tarefas

    tarefas.forEach((tarefa, indice) => {

        const y =
            inicioY + indice * alturaLinha;

        const barra = calcularBarraGantt(
            tarefa,
            periodo
        );

        const x =
            inicioX +
            barra.esquerda / 100 * larguraGrafico;

        const w =
            barra.largura / 100 * larguraGrafico;

        const estado = obterEstado(tarefa);

        ctx.fillStyle = "#26332d";
        ctx.font = "17px Arial";

        ctx.fillText(
            ajustarTexto(
                ctx,
                tarefa.nome,
                larguraNome - 15
            ),
            margem,
            y + 26
        );

        // Duração planeada

        ctx.fillStyle = VERDE_CLARO;

        ctx.fillRect(
            x,
            y + 8,
            w,
            26
        );

        // Percentagem executada

        ctx.fillStyle =
            estado === "Atrasada"
                ? VERMELHO
                : VERDE;

        ctx.fillRect(
            x,
            y + 8,
            w * tarefa.progresso / 100,
            26
        );

        // Percentagem

        ctx.fillStyle = "#26332d";

        ctx.fillText(
            `${tarefa.progresso}%`,
            inicioX + larguraGrafico + 15,
            y + 26
        );

        // Linha separadora

        ctx.strokeStyle = "#e0e5e2";

        ctx.beginPath();
        ctx.moveTo(margem, y + alturaLinha);
        ctx.lineTo(
            largura - margem,
            y + alturaLinha
        );
        ctx.stroke();
    });


    // Legenda

    const legenda = [
        { cor: VERDE, texto: "Executado" },
        { cor: VERDE_CLARO, texto: "Planeado" },
        {
            cor: VERMELHO,
            texto: "Execução em atraso"
        }
    ];

    legenda.forEach((item, indice) => {

        const x = margem + indice * 270;

        ctx.fillStyle = item.cor;

        ctx.fillRect(
            x,
            fimY + 30,
            24,
            18
        );

        ctx.fillStyle = "#26332d";
        ctx.font = "17px Arial";

        ctx.fillText(
            item.texto,
            x + 32,
            fimY + 45
        );
    });


    // Rodapé

    ctx.fillStyle = "#18543e";
    ctx.font = "16px Arial";

    ctx.fillText(
        "CodeLab Gantt Lab — Aprender. Programar. Criar. Continuar.",
        margem,
        altura - 25
    );

    return canvas;
}


// Exportar PNG

export async function exportarGanttPNG(planeamento) {

    const canvas = criarCanvasGantt(planeamento);

    const blob = await new Promise(
        (resolve, reject) => {

            canvas.toBlob(resultado => {

                if (resultado) {
                    resolve(resultado);
                } else {
                    reject(
                        new Error(
                            "Não foi possível gerar o PNG."
                        )
                    );
                }

            }, "image/png");
        }
    );

    descarregarBlob(
        blob,
        `Gantt-${obterNomeFicheiro(
            planeamento.nomeProjeto
        )}.png`
    );
}


// Imprimir ou guardar em PDF

export function imprimirGantt(planeamento) {

    const canvas = criarCanvasGantt(planeamento);

    const janela = window.open(
        "",
        "_blank"
    );

    if (!janela) {
        throw new Error(
            "Permite a abertura de janelas no navegador."
        );
    }

    const documento = janela.document;

    documento.title = "CodeLab — Diagrama de Gantt";

    const estilo = documento.createElement("style");

    estilo.textContent = `
        @page {
            size: A4 landscape;
            margin: 10mm;
        }

        body {
            margin: 0;
            background: white;
        }

        img {
            display: block;
            width: 100%;
            height: auto;
        }

        @media print {
            img {
                max-height: 185mm;
                object-fit: contain;
            }
        }
    `;

    documento.head.appendChild(estilo);

    const imagem = documento.createElement("img");

    imagem.alt = "Diagrama de Gantt";

    imagem.onload = () => {
        janela.focus();
        janela.print();
    };

    documento.body.appendChild(imagem);

    imagem.src = canvas.toDataURL("image/png");
}


// Exportar Excel

export async function exportarGanttExcel(planeamento) {

    const {
        nome,
        tarefas,
        periodo
    } = prepararDados(planeamento);

    // Limite da grelha diária desta versão

    if (periodo.duracao > 730) {
        throw new Error(
            "A exportação Excel suporta até 730 dias."
        );
    }

    // Carregar a biblioteca apenas quando necessário

    const modulo = await import("exceljs");

    const ExcelJS = modulo.default ?? modulo;

    const workbook = new ExcelJS.Workbook();

    workbook.creator = "CodeLab Gantt Lab";
    workbook.created = new Date();

    workbook.calcProperties.fullCalcOnLoad = true;


    // Folha 1 — Planeamento

    const folha = workbook.addWorksheet(
        "Planeamento"
    );

    folha.columns = [
        { header: "Tarefa", key: "nome", width: 45 },
        { header: "Fase", key: "fase", width: 25 },
        { header: "Início", key: "inicio", width: 15 },
        { header: "Conclusão", key: "fim", width: 15 },
        { header: "Duração (dias)", key: "duracao", width: 18 },
        { header: "Progresso", key: "progresso", width: 15 },
        { header: "Estado", key: "estado", width: 18 },
        { header: "Observações", key: "observacoes", width: 50 }
    ];

    tarefas.forEach((tarefa, indice) => {

        const linha = indice + 2;

        folha.addRow({
            nome: tarefa.nome,
            fase: tarefa.fase,

            inicio: new Date(
                tarefa.inicio + "T00:00:00Z"
            ),

            fim: new Date(
                tarefa.fim + "T00:00:00Z"
            ),

            duracao: {
                formula: `D${linha}-C${linha}+1`,
                result: calcularDuracao(
                    tarefa.inicio,
                    tarefa.fim
                )
            },

            progresso: tarefa.progresso / 100,

            estado: {
                formula:
                    `IF(F${linha}>=1,"Concluída",` +
                    `IF(D${linha}<TODAY(),"Atrasada",` +
                    `IF(F${linha}>0,"Em execução",` +
                    `IF(C${linha}>TODAY(),"Planeada","Pendente"))))`,

                result: obterEstado(tarefa)
            },

            observacoes: tarefa.observacoes
        });
    });

    folha.getColumn("C").numFmt = "dd/mm/yyyy";
    folha.getColumn("D").numFmt = "dd/mm/yyyy";
    folha.getColumn("F").numFmt = "0%";

    folha.views = [
        {
            state: "frozen",
            ySplit: 1
        }
    ];

    folha.autoFilter = `A1:H${tarefas.length + 1}`;

    folha.getRow(1).height = 25;

    folha.getRow(1).eachCell(celula => {

        celula.fill = {
            type: "pattern",
            pattern: "solid",
            fgColor: { argb: "FF18543E" }
        };

        celula.font = {
            bold: true,
            color: { argb: "FFFFFFFF" }
        };
    });

    for (
        let linha = 2;
        linha <= tarefas.length + 1;
        linha++
    ) {

        folha.getCell(`F${linha}`).dataValidation = {
            type: "decimal",
            operator: "between",
            formulae: [0, 1],
            showErrorMessage: true,
            error: "Introduz um valor entre 0% e 100%."
        };

        if (linha % 2 === 0) {

            folha.getRow(linha).eachCell(celula => {

                celula.fill = {
                    type: "pattern",
                    pattern: "solid",
                    fgColor: { argb: "FFF0F5F2" }
                };
            });
        }
    }


    // Folha 2 — Diagrama de Gantt

    const gantt = workbook.addWorksheet(
        "Diagrama de Gantt"
    );

    gantt.getColumn(1).width = 45;
    gantt.getColumn(2).width = 14;

    gantt.mergeCells("A1:B1");

    gantt.getCell("A1").value =
        nome + " — Diagrama de Gantt";

    gantt.getCell("A1").font = {
        bold: true,
        color: { argb: "FF18543E" }
    };

    gantt.getCell("A3").value = "Tarefa";
    gantt.getCell("B3").value = "Progresso";


    // Criar uma coluna para cada dia

    for (
        let dia = 0;
        dia < periodo.duracao;
        dia++
    ) {

        const coluna = dia + 3;

        const data = adicionarDias(
            periodo.inicio,
            dia
        );

        const celula = gantt.getCell(
            3,
            coluna
        );

        celula.value = new Date(
            data + "T00:00:00Z"
        );

        celula.numFmt = "dd";

        celula.alignment = {
            horizontal: "center"
        };

        gantt.getColumn(coluna).width = 3.5;
    }


    // Agrupar dias por mês

    obterEscalaMensal(periodo).forEach(mes => {

        const primeira =
            Math.round(
                mes.esquerda / 100 *
                periodo.duracao
            ) + 3;

        const ultima =
            primeira +
            calcularDuracao(
                mes.inicio,
                mes.fim
            ) - 1;

        if (ultima > primeira) {
            gantt.mergeCells(
                2, primeira,
                2, ultima
            );
        }

        const celula = gantt.getCell(
            2,
            primeira
        );

        celula.value = mes.nome;

        celula.alignment = {
            horizontal: "center"
        };

        celula.font = {
            bold: true,
            color: { argb: "FFFFFFFF" }
        };

        celula.fill = {
            type: "pattern",
            pattern: "solid",
            fgColor: { argb: "FF18543E" }
        };
    });


    // Ligar o Gantt aos dados da primeira folha

    tarefas.forEach((tarefa, indice) => {

        const linhaGantt = indice + 4;
        const linhaDados = indice + 2;

        gantt.getCell(
            linhaGantt, 1
        ).value = {
            formula: `Planeamento!A${linhaDados}`,
            result: tarefa.nome
        };

        gantt.getCell(
            linhaGantt, 2
        ).value = {
            formula: `Planeamento!F${linhaDados}`,
            result: tarefa.progresso / 100
        };

        gantt.getCell(
            linhaGantt, 2
        ).numFmt = "0%";

        // Colunas auxiliares após a escala temporal

        const colInicio = periodo.duracao + 3;
        const colFim = periodo.duracao + 4;

        gantt.getCell(
            linhaGantt, colInicio
        ).value = {
            formula: `Planeamento!C${linhaDados}`
        };

        gantt.getCell(
            linhaGantt, colFim
        ).value = {
            formula: `Planeamento!D${linhaDados}`
        };
    });


    // Ocultar colunas auxiliares

    const colunaInicio = gantt.getColumn(
        periodo.duracao + 3
    );

    const colunaFim = gantt.getColumn(
        periodo.duracao + 4
    );

    colunaInicio.hidden = true;
    colunaFim.hidden = true;

    const refInicio = `$${colunaInicio.letter}4`;
    const refFim = `$${colunaFim.letter}4`;

    const ultimaColuna = gantt.getColumn(
        periodo.duracao + 2
    ).letter;

    const intervalo =
        `C4:${ultimaColuna}${tarefas.length + 3}`;

    const dentroPrazo =
        `C$3>=${refInicio},C$3<=${refFim}`;

    const executado =
        `C$3<${refInicio}+ROUNDUP((${refFim}-${refInicio}+1)*$B4,0)`;


    // Formatação condicional dinâmica

    gantt.addConditionalFormatting({

        ref: intervalo,

        rules: [

            // Execução de tarefa atrasada

            {
                type: "expression",
                priority: 1,

                formulae: [
                    `AND(${dentroPrazo},${executado},${refFim}<TODAY(),$B4<1)`
                ],

                style: {
                    fill: {
                        type: "pattern",
                        pattern: "solid",
                        bgColor: { argb: "FFDC3545" }
                    }
                }
            },

            // Execução normal

            {
                type: "expression",
                priority: 2,

                formulae: [
                    `AND(${dentroPrazo},${executado},OR(${refFim}>=TODAY(),$B4>=1))`
                ],

                style: {
                    fill: {
                        type: "pattern",
                        pattern: "solid",
                        bgColor: { argb: "FF247650" }
                    }
                }
            },

            // Parte ainda não executada

            {
                type: "expression",
                priority: 3,

                formulae: [
                    `AND(${dentroPrazo},NOT(${executado}))`
                ],

                style: {
                    fill: {
                        type: "pattern",
                        pattern: "solid",
                        bgColor: { argb: "FFC5DFD1" }
                    }
                }
            }
        ]
    });

    gantt.views = [
        {
            state: "frozen",
            xSplit: 2,
            ySplit: 3,
            zoomScale: 75
        }
    ];

    gantt.pageSetup = {
        paperSize: 9,
        orientation: "landscape",
        fitToPage: true,
        fitToWidth: 1,
        fitToHeight: 0
    };


    // Gerar ficheiro Excel

    const buffer =
        await workbook.xlsx.writeBuffer();

    const blob = new Blob(
        [buffer],
        {
            type:
                "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        }
    );

    descarregarBlob(
        blob,
        `Gantt-${obterNomeFicheiro(nome)}.xlsx`
    );
}