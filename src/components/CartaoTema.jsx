import { Card, Button } from "react-bootstrap";

function CartaoTema({
    icone: Icone,
    titulo,
    descricao,
    onAprender
}) {
    return (
        <Card className="cartao-tema h-100 text-center">
            <Card.Body className="d-flex flex-column">

                <div className="mb-3">
                    <Icone size={40} color="#247650" />
                </div>

                <Card.Title>
                    {titulo}
                </Card.Title>

                <Card.Text>
                    {descricao}
                </Card.Text>

                <Button
                    variant="success"
                    className="mt-auto"
                    onClick={onAprender}
                >
                    Aprender
                </Button>

            </Card.Body>
        </Card>
    );
}

export default CartaoTema;