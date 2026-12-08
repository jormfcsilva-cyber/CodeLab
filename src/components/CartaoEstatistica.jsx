
import { Card } from "react-bootstrap";

function CartaoEstatistica({
    icone: Icone,
    titulo,
    valor
}) {
    return (
        <Card className="h-100 text-center shadow-sm">

            <Card.Body>

                <Icone size={32} color="#247650" />

                <p className="text-muted mt-3 mb-2">
                    {titulo}
                </p>

                <h3 className="titulo-principal mb-0">
                    {valor}
                </h3>

            </Card.Body>

        </Card>
    );
}

export default CartaoEstatistica;
