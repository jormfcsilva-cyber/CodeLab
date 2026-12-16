import { lerRelatorio, guardarRelatorio, validarRelatorio, CHAVE_RELATORIO } from "../services/servicoPAP";

import { useState, useEffect } from "react";

const CHAVE = "codelab-progresso";

function lerProgresso() {
    try {
        const dados = localStorage.getItem(CHAVE);
        const progresso = dados ? JSON.parse(dados) : [];

        return Array.isArray(progresso) ? progresso : [];
    } catch (erro) {
        console.error("Erro ao recuperar o progresso:", erro);
        return [];
    }
}

// Formato de cópia de segurança, independente do navegador.
export function validarCopiaProgresso(copia) {
    if (!copia || copia.aplicacao !== "CodeLab" || ![1, 2].includes(copia.versao) || !Array.isArray(copia.resultados)) {
        throw new Error("Ficheiro de progresso CodeLab inválido ou incompatível.");
    }
    if (copia.versao === 2) validarRelatorio(copia.relatorioPAP);
    return copia.resultados.map((r, i) => {
        if (!r || typeof r.id !== "string" || !r.id.trim() ||
            typeof r.tema !== "string" || !r.tema.trim() ||
            !Number.isSafeInteger(r.total) || r.total <= 0 ||
            !Number.isSafeInteger(r.corretas) || r.corretas < 0 || r.corretas > r.total ||
            !Number.isFinite(r.classificacao) || r.classificacao < 0 || r.classificacao > 20 ||
            Math.abs(r.classificacao - r.corretas / r.total * 20) > 0.000001 ||
            typeof r.data !== "string" || !Number.isFinite(Date.parse(r.data))) {
            throw new Error(`Resultado inválido na posição ${i + 1}. Nenhum dado foi importado.`);
        }
        return { id:r.id, tema:r.tema, corretas:r.corretas, total:r.total, classificacao:r.classificacao, data:r.data };
    });
}

export function combinarProgresso(existentes, novos) {
    const ids = new Set(existentes.map(r => r?.id));
    const resultados = [...existentes];
    let importados = 0;
    for (const r of novos) {
        if (ids.has(r.id)) continue;
        ids.add(r.id);
        resultados.push(r);
        importados++;
    }
    return { resultados, importados, duplicados: novos.length - importados };
}

function useProgresso() {

    const [progresso, setProgresso] = useState(lerProgresso);

    useEffect(() => {
        function atualizarProgresso() {
            setProgresso(lerProgresso());
        }

        window.addEventListener(
            "codelab-progresso-atualizado",
            atualizarProgresso
        );

        window.addEventListener("storage", atualizarProgresso);

        return () => {
            window.removeEventListener(
                "codelab-progresso-atualizado",
                atualizarProgresso
            );

            window.removeEventListener(
                "storage",
                atualizarProgresso
            );
        };
    }, []);

    function registarResultado(tema, corretas, total) {

        const novoResultado = {
            id: crypto.randomUUID(),
            tema,
            corretas,
            total,
            classificacao: (corretas / total) * 20,
            data: new Date().toISOString()
        };

        const novoProgresso = [
            ...lerProgresso(),
            novoResultado
        ];

        try {
            localStorage.setItem(
                CHAVE,
                JSON.stringify(novoProgresso)
            );

            setProgresso(novoProgresso);

            window.dispatchEvent(
                new Event("codelab-progresso-atualizado")
            );

            return true;

        } catch (erro) {
            console.error("Erro ao guardar o progresso:", erro);
            return false;
        }
    }

    function exportarProgresso() {
        return { aplicacao: "CodeLab", versao: 2, relatorioPAP: lerRelatorio(), dataExportacao: new Date().toISOString(), resultados: lerProgresso() };
    }

    function importarProgresso(copia) {
        const novos = validarCopiaProgresso(copia);
        // Leitura estrita: não substituir dados existentes se estiverem corrompidos.
        const bruto = localStorage.getItem(CHAVE);
        const existentes = bruto === null ? [] : JSON.parse(bruto);
        if (!Array.isArray(existentes)) throw new Error("Os dados locais não são válidos. Importação cancelada.");
        const { resultados, importados, duplicados } = combinarProgresso(existentes, novos);
        const anteriorRelatorio = localStorage.getItem(CHAVE_RELATORIO);
        if (copia.versao === 2) lerRelatorio(); // não substituir dados locais inválidos
        try {
            if (copia.versao === 2) guardarRelatorio(copia.relatorioPAP);
            if (importados) localStorage.setItem(CHAVE, JSON.stringify(resultados));
        } catch (erro) {
            if (copia.versao === 2) {
                try {
                    if (anteriorRelatorio === null) localStorage.removeItem(CHAVE_RELATORIO);
                    else localStorage.setItem(CHAVE_RELATORIO, anteriorRelatorio);
                } catch { throw new Error("Falha de armazenamento; verifica os dados locais."); }
            }
            throw erro;
        }
        if (importados) {
            setProgresso(resultados);
            window.dispatchEvent(new Event("codelab-progresso-atualizado"));
        }
        return { importados, duplicados };
    }

    return { progresso, registarResultado, exportarProgresso, importarProgresso };
}

export default useProgresso;
