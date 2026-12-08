// Superclasse Produto

class Produto {

    #id;
    #nome;
    #preco;
    #stock;

    constructor(id, nome, preco, stock) {

        if (!Number.isSafeInteger(id) || id <= 0) {
            throw new Error("Identificador inválido.");
        }

        if (typeof nome !== "string" || nome.trim() === "") {
            throw new Error("Nome inválido.");
        }

        if (
            !Number.isFinite(preco) ||
            preco <= 0 ||
            Math.round(preco * 100) <= 0 ||
            !Number.isSafeInteger(Math.round(preco * 100)) ||
            Math.abs(preco * 100 - Math.round(preco * 100)) > 0.000001
        ) {
            throw new Error("Preço inválido.");
        }

        if (!Number.isSafeInteger(stock) || stock < 0) {
            throw new Error("Stock inválido.");
        }

        this.#id = id;
        this.#nome = nome.trim();
        this.#preco = Math.round(preco * 100) / 100;
        this.#stock = stock;
    }


    // Métodos de consulta

    consultarId() {
        return this.#id;
    }

    consultarNome() {
        return this.#nome;
    }

    consultarPreco() {
        return this.#preco;
    }

    consultarStock() {
        return this.#stock;
    }


    // Métodos que podem ser redefinidos

    consultarCategoria() {
        return "Geral";
    }

    consultarDetalhe() {
        return "";
    }

    calcularDesconto() {
        return 0;
    }


    // Cálculo polimórfico do preço final

    calcularPrecoFinal() {

        const precoFinal =
            this.#preco * (1 - this.calcularDesconto());

        return Math.round(precoFinal * 100) / 100;
    }


    // Vender uma determinada quantidade

    vender(quantidade = 1) {

        if (
            !Number.isSafeInteger(quantidade) ||
            quantidade <= 0
        ) {

            return {
                sucesso: false,
                mensagem: "Quantidade inválida."
            };
        }

        if (quantidade > this.#stock) {

            return {
                sucesso: false,
                mensagem: "Stock insuficiente."
            };
        }

        this.#stock -= quantidade;

        return {
            sucesso: true,
            mensagem: "Venda efetuada com sucesso.",
            quantidade: quantidade,
            total: Math.round(
                this.calcularPrecoFinal() * quantidade * 100
            ) / 100
        };
    }


    // Repor stock

    reporStock(quantidade = 1) {

        if (
            !Number.isSafeInteger(quantidade) ||
            quantidade <= 0 ||
            !Number.isSafeInteger(this.#stock + quantidade)
        ) {

            return {
                sucesso: false,
                mensagem: "Quantidade inválida."
            };
        }

        this.#stock += quantidade;

        return {
            sucesso: true,
            mensagem: "Stock atualizado com sucesso."
        };
    }


    // Obter uma representação dos dados

    consultarDados() {

        return {
            id: this.#id,
            nome: this.#nome,
            preco: this.#preco,
            stock: this.#stock,
            categoria: this.consultarCategoria(),
            detalhe: this.consultarDetalhe(),
            desconto: this.calcularDesconto(),
            precoFinal: this.calcularPrecoFinal()
        };
    }
}


// Subclasse Eletronica

class Eletronica extends Produto {

    #garantia;

    constructor(id, nome, preco, stock, garantia) {

        super(id, nome, preco, stock);

        if (
            !Number.isSafeInteger(garantia) ||
            garantia <= 0
        ) {
            throw new Error("Garantia inválida.");
        }

        this.#garantia = garantia;
    }

    consultarCategoria() {
        return "Eletrónica";
    }

    consultarDetalhe() {
        return `Garantia: ${this.#garantia} meses`;
    }

    calcularDesconto() {
        return 0.05;
    }

    consultarGarantia() {
        return this.#garantia;
    }
}


// Subclasse Roupa

class Roupa extends Produto {

    #tamanho;

    constructor(id, nome, preco, stock, tamanho) {

        super(id, nome, preco, stock);

        if (
            typeof tamanho !== "string" ||
            tamanho.trim() === ""
        ) {
            throw new Error("Tamanho inválido.");
        }

        this.#tamanho = tamanho.trim();
    }

    consultarCategoria() {
        return "Roupa";
    }

    consultarDetalhe() {
        return `Tamanho: ${this.#tamanho}`;
    }

    calcularDesconto() {
        return 0.15;
    }

    consultarTamanho() {
        return this.#tamanho;
    }
}


// Subclasse Livro

class Livro extends Produto {

    #autor;

    constructor(id, nome, preco, stock, autor) {

        super(id, nome, preco, stock);

        if (
            typeof autor !== "string" ||
            autor.trim() === ""
        ) {
            throw new Error("Autor inválido.");
        }

        this.#autor = autor.trim();
    }

    consultarCategoria() {
        return "Livro";
    }

    consultarDetalhe() {
        return `Autor: ${this.#autor}`;
    }

    calcularDesconto() {
        return 0.10;
    }

    consultarAutor() {
        return this.#autor;
    }
}


// Criar um produto de acordo com a categoria

function criarProduto(
    categoria,
    id,
    nome,
    preco,
    stock,
    detalhe
) {

    switch (categoria) {

        case "Eletrónica":

            return new Eletronica(
                id,
                nome,
                preco,
                stock,
                Number(detalhe)
            );

        case "Roupa":

            return new Roupa(
                id,
                nome,
                preco,
                stock,
                detalhe
            );

        case "Livro":

            return new Livro(
                id,
                nome,
                preco,
                stock,
                detalhe
            );

        default:

            throw new Error("Categoria inválida.");
    }
}


// Criar uma cópia de um produto
// Preservar a imutabilidade do estado React

function copiarProduto(produto) {

    const dados = produto.consultarDados();

    let detalhe;

    if (produto instanceof Eletronica) {

        detalhe = produto.consultarGarantia();

    } else if (produto instanceof Roupa) {

        detalhe = produto.consultarTamanho();

    } else if (produto instanceof Livro) {

        detalhe = produto.consultarAutor();

    } else {

        throw new Error("Tipo de produto inválido.");
    }

    return criarProduto(
        dados.categoria,
        dados.id,
        dados.nome,
        dados.preco,
        dados.stock,
        detalhe
    );
}


// Criar o catálogo inicial

function criarCatalogo() {

    return [

        new Eletronica(
            1,
            "Computador portátil",
            799,
            5,
            36
        ),

        new Roupa(
            2,
            "T-shirt CodeLab",
            25,
            10,
            "L"
        ),

        new Livro(
            3,
            "Programação em Python",
            30,
            8,
            "Autor exemplo"
        )

    ];
}


// Exportação

export {
    Produto,
    Eletronica,
    Roupa,
    Livro,
    criarProduto,
    copiarProduto,
    criarCatalogo
};