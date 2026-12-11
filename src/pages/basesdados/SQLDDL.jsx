import { Container, Button } from "react-bootstrap";
import { FaFileCode, FaArrowLeft } from "react-icons/fa";
import { Link } from "react-router-dom";

import SimuladorSQLDDL from "../../components/SimuladorSQLDDL";

function SQLDDL() {
    return (

        <Container className="py-4">

            <div className="text-center mb-4">

                <FaFileCode
                    size={60}
                    color="#247650"
                />

                <h1 className="titulo-principal mt-3">
                    Linguagem SQL — DDL
                </h1>

                <p className="lead">
                    Data Definition Language
                </p>

            </div>

            <SimuladorSQLDDL />

            <Button
                as={Link}
                to="/bases-dados"
                variant="outline-success"
                className="mt-4"
            >
                <FaArrowLeft /> Voltar às Bases de dados
            </Button>

        </Container>
    );
}

export default SQLDDL;