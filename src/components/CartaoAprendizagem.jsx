import { Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

function CartaoAprendizagem({
    titulo,
    descricao,
    icone: Icone,
    caminho
}) {
    return (
        <Card className="cartao-aprendizagem h-100 text-center">

            <Card.Body className="d-flex flex-column">

                <div className="mb-3">
                    <Icone size={45} color="#247650" />
                </div>

                <Card.Title>
                    {titulo}
                </Card.Title>

                <Card.Text>
                    {descricao}
                </Card.Text>

                <Button
                    as={Link}
                    to={caminho}
                    variant="success"
                    className="mt-auto"
                >
                    Explorar
                </Button>

            </Card.Body>

        </Card>
    );
}

export default CartaoAprendizagem;