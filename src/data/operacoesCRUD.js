
export const operacoesCRUD = [
    {
        id: "C",
        nome: "Create",
        descricao: "Inserir novos registos",
        comando: "INSERT",
        cor: "success"
    },
    {
        id: "R",
        nome: "Read",
        descricao: "Consultar registos",
        comando: "SELECT",
        cor: "primary"
    },
    {
        id: "U",
        nome: "Update",
        descricao: "Atualizar registos existentes",
        comando: "UPDATE",
        cor: "warning"
    },
    {
        id: "D",
        nome: "Delete",
        descricao: "Eliminar registos",
        comando: "DELETE",
        cor: "danger"
    }
];

export const linguagensCRUD = [
    "Python",
    "Node.js",
    "PHP",
    "C#",
    "Java"
];

// Gerar exemplos de código parametrizado
export function gerarCodigoCRUD(
    linguagem,
    sql,
    parametros,
    operacao
) {
    const consulta = operacao === "R";

    // Normalizar espaços para apresentação
    const comando = sql.replace(/\s+/g, " ").trim();

    switch (linguagem) {
        case "Python":
            return `# mysql-connector-python

sql = "${comando.replace(/\?/g, "%s")}"

cursor = ligacao.cursor()
cursor.execute(sql, tuple(parametros))

${consulta
                    ? "registos = cursor.fetchall()\nprint(registos)"
                    : "ligacao.commit()"}

cursor.close()`;

        case "Node.js":
            return `// mysql2/promise

const sql = "${comando}";

const [resultado] = await ligacao.execute(
    sql,
    parametros
);

${consulta
                    ? "console.log(resultado);"
                    : "console.log(resultado.affectedRows);"}`;

        case "PHP":
            return `// PDO

$sql = "${comando}";

$stmt = $pdo->prepare($sql);
$stmt->execute($parametros);

${consulta
                    ? "$registos = $stmt->fetchAll(PDO::FETCH_ASSOC);"
                    : "echo $stmt->rowCount();"}`;

        case "C#": {
            let indice = 0;

            const sqlCS = comando.replace(
                /\?/g,
                () => `@p${++indice}`
            );

            const associacoes = parametros.map(
                (_, i) =>
                    `cmd.Parameters.AddWithValue("@p${i + 1}", parametros[${i}]);`
            ).join("\n");

            return `// MySqlConnector

using var cmd = new MySqlCommand(
    "${sqlCS}",
    ligacao
);

${associacoes}

${consulta
                    ? "using var reader = cmd.ExecuteReader();"
                    : "int linhas = cmd.ExecuteNonQuery();"}
`;
        }

        case "Java": {
            const associacoes = parametros.map(
                (_, i) =>
                    `    stmt.setObject(${i + 1}, parametros[${i}]);`
            ).join("\n");

            return `// JDBC — MySQL Connector/J

String sql = "${comando}";

try (PreparedStatement stmt =
        ligacao.prepareStatement(sql)) {

${associacoes}

${consulta
                    ? `    try (ResultSet rs = stmt.executeQuery()) {
        while (rs.next()) {
            System.out.println(rs.getString("nome"));
        }
    }`
                    : "    int linhas = stmt.executeUpdate();"}
}`;
        }

        default:
            return comando;
    }
}
