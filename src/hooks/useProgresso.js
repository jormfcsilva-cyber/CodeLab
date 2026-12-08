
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

    return {
        progresso,
        registarResultado
    };
}

export default useProgresso;
