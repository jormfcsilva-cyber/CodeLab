
// Inserir um elemento
export function inserirElemento(array, valor) {
    return [...array, valor];
}

// Remover um elemento pelo índice
export function removerElemento(array, indice) {
    return array.filter((_, i) => i !== indice);
}

// Pesquisar um elemento
export function pesquisarElemento(array, valor) {
    return array.indexOf(valor);
}

// Calcular a soma
export function calcularSoma(array) {
    return array.reduce((soma, valor) => soma + valor, 0);
}

// Calcular a média
export function calcularMedia(array) {
    if (array.length === 0) return null;

    return calcularSoma(array) / array.length;
}

// Obter o valor mínimo
export function obterMinimo(array) {
    if (array.length === 0) return null;

    return Math.min(...array);
}

// Obter o valor máximo
export function obterMaximo(array) {
    if (array.length === 0) return null;

    return Math.max(...array);
}

// Ordenar através do algoritmo Bubble Sort
export function bubbleSort(array) {
    const resultado = [...array];

    for (let i = 0; i < resultado.length - 1; i++) {
        for (let j = 0; j < resultado.length - i - 1; j++) {

            if (resultado[j] > resultado[j + 1]) {
                const temporario = resultado[j];

                resultado[j] = resultado[j + 1];
                resultado[j + 1] = temporario;
            }
        }
    }

    return resultado;
}
