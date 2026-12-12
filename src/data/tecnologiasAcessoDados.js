const tecnologiasAcessoDados = [
    {
        id: "python",
        linguagem: "Python",
        conector: "mysql-connector-python",
        ambiente: "VS Code / PyCharm",
        instalacao: "pip install mysql-connector-python",
        descricao: "Conector oficial do MySQL para Python.",

        codigoLigacao: `import mysql.connector

ligacao = mysql.connector.connect(
    host="localhost",
    port=3306,
    user="codelab_app",
    password="...",
    database="codelab_shop"
)

print("Ligação estabelecida!")`,

        codigoConsulta: `cursor = ligacao.cursor()

cursor.execute(
    "SELECT id, nome, preco FROM Produtos"
)

for produto in cursor.fetchall():
    print(produto)

cursor.close()
ligacao.close()`,

        codigoParametrizado: `sql = "SELECT * FROM Produtos WHERE id = %s"

cursor.execute(sql, (3,))

print(cursor.fetchone())`
    },

    {
        id: "nodejs",
        linguagem: "Node.js",
        conector: "mysql2",
        ambiente: "VS Code",
        instalacao: "npm install mysql2",
        descricao: "Conector MySQL para aplicações JavaScript no servidor.",

        codigoLigacao: `import mysql from "mysql2/promise";

const ligacao = await mysql.createConnection({
    host: "localhost",
    port: 3306,
    user: "codelab_app",
    password: "...",
    database: "codelab_shop"
});

console.log("Ligação estabelecida!");`,

        codigoConsulta: `const [produtos] = await ligacao.execute(
    "SELECT id, nome, preco FROM Produtos"
);

console.table(produtos);

await ligacao.end();`,

        codigoParametrizado: `const [produtos] = await ligacao.execute(
    "SELECT * FROM Produtos WHERE id = ?",
    [3]
);

console.table(produtos);`
    },

    {
        id: "php",
        linguagem: "PHP",
        conector: "PDO",
        ambiente: "VS Code / WampServer",
        instalacao: "Ativar a extensão pdo_mysql",
        descricao: "Interface de acesso a bases de dados através do PHP.",

        codigoLigacao: `<?php

$ligacao = new PDO(
    "mysql:host=localhost;port=3306;dbname=codelab_shop;charset=utf8mb4",
    "codelab_app",
    "..."
);

$ligacao->setAttribute(
    PDO::ATTR_ERRMODE,
    PDO::ERRMODE_EXCEPTION
);

echo "Ligação estabelecida!";`,

        codigoConsulta: `$sql = "SELECT id, nome, preco FROM Produtos";

$resultado = $ligacao->query($sql);

foreach ($resultado as $produto) {
    echo $produto["nome"] . " ";
    echo $produto["preco"] . PHP_EOL;
}

$resultado = null;
$ligacao = null;`,

        codigoParametrizado: `$sql = "SELECT * FROM Produtos WHERE id = ?";

$stmt = $ligacao->prepare($sql);
$stmt->execute([3]);

print_r($stmt->fetch(PDO::FETCH_ASSOC));`
    },

    {
        id: "csharp",
        linguagem: "C#",
        conector: "MySqlConnector",
        ambiente: "Visual Studio / VS Code",
        instalacao: "dotnet add package MySqlConnector",
        descricao: "Fornecedor de acesso a MySQL e MariaDB para .NET.",

        codigoLigacao: `using MySqlConnector;

using var ligacao = new MySqlConnection(
    "Server=localhost;Port=3306;" +
    "Database=codelab_shop;" +
    "User ID=codelab_app;Password=...;"
);

ligacao.Open();

Console.WriteLine("Ligação estabelecida!");`,

        codigoConsulta: `using var comando = new MySqlCommand(
    "SELECT id, nome, preco FROM Produtos",
    ligacao
);

using var leitor = comando.ExecuteReader();

while (leitor.Read())
{
    Console.WriteLine(
        leitor["nome"] + " " + leitor["preco"]
    );
}`,

        codigoParametrizado: `using var comando = new MySqlCommand(
    "SELECT * FROM Produtos WHERE id = @id",
    ligacao
);

comando.Parameters.AddWithValue("@id", 3);

using var leitor = comando.ExecuteReader();

while (leitor.Read())
{
    Console.WriteLine(leitor["nome"]);
}`
    },

    {
        id: "java",
        linguagem: "Java",
        conector: "JDBC / MySQL Connector/J",
        ambiente: "NetBeans / IntelliJ IDEA / Eclipse / VS Code",
        instalacao: "Adicionar MySQL Connector/J ao projeto (Maven ou JAR).",
        descricao: "API Java de acesso a bases de dados através de JDBC.",

        codigoLigacao: `import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

public class LigacaoBD {

    public static void main(String[] args) {

        String url =
            "jdbc:mysql://localhost:3306/codelab_shop";

        String utilizador = "codelab_app";
        String password = "...";

        try (Connection ligacao =
                DriverManager.getConnection(
                    url, utilizador, password)) {

            System.out.println(
                "Ligação estabelecida!"
            );

        } catch (SQLException e) {
            System.out.println(e.getMessage());
        }
    }
}`,

        codigoConsulta: `String sql =
    "SELECT id, nome, preco FROM Produtos";

try (Statement stmt = ligacao.createStatement();
     ResultSet rs = stmt.executeQuery(sql)) {

    while (rs.next()) {
        System.out.println(
            rs.getString("nome") + " " +
            rs.getBigDecimal("preco")
        );
    }
}`,

        codigoParametrizado: `String sql =
    "SELECT * FROM Produtos WHERE id = ?";

try (PreparedStatement ps =
        ligacao.prepareStatement(sql)) {

    ps.setInt(1, 3);

    try (ResultSet rs = ps.executeQuery()) {

        while (rs.next()) {
            System.out.println(
                rs.getString("nome")
            );
        }
    }
}`
    }
];

export default tecnologiasAcessoDados;