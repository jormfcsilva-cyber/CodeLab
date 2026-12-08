import { Card } from "react-bootstrap";
import { FaCubes, FaArrowDown } from "react-icons/fa";

function DiagramaClasse() {

    return (
        <div className="text-center my-4">

            <h5 className="mb-4">
                Representação UML da classe Aluno
            </h5>

            <Card
                className="mx-auto shadow-sm"
                style={{
                    maxWidth: "300px",
                    border: "2px solid #247650"
                }}
            >

                {/* Nome da classe */}

                <Card.Header
                    style={{
                        backgroundColor: "#247650",
                        color: "white"
                    }}
                >

                    <FaCubes size={28} />

                    <div className="small mt-2">
                        «class»
                    </div>

                    <h4 className="mb-1">
                        Aluno
                    </h4>

                </Card.Header>

                {/* Atributos */}

                <Card.Body
                    className="text-start"
                    style={{
                        backgroundColor: "#e4f1ea"
                    }}
                >

                    <h6 className="text-success">
                        Atributos
                    </h6>

                    <div>+ nome : string</div>

                    <div>+ idade : int</div>

                </Card.Body>

                {/* Métodos */}

                <Card.Body
                    className="text-start border-top"
                    style={{
                        backgroundColor: "#e4f1ea"
                    }}
                >

                    <h6 className="text-success">
                        Métodos
                    </h6>

                    <div>+ apresentar()</div>

                </Card.Body>

            </Card>

            <FaArrowDown
                size={30}
                color="#247650"
                className="my-3"
            />

            <Card
                className="mx-auto shadow-sm"
                style={{
                    maxWidth: "350px",
                    backgroundColor: "#e4f1ea",
                    border: "1px solid #247650"
                }}
            >

                <Card.Body>

                    <h6 className="text-success">
                        Instanciação
                    </h6>

                    <p className="mb-0">
                        Criação de objetos a partir
                        da classe Aluno.
                    </p>

                </Card.Body>

            </Card>

            <p className="text-muted small mt-3">
                O símbolo + representa um membro público.
            </p>

        </div>
    );
}

export default DiagramaClasse;