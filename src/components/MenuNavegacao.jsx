import { Container, Nav, Navbar } from "react-bootstrap";
import { NavLink } from "react-router-dom";
import { FaLaptopCode } from "react-icons/fa";

const MenuNavegacao = () => {
    return (
        <Navbar
            expand="lg"
            variant="dark"
            style={{ backgroundColor: "#18543E" }}
            collapseOnSelect
        >
            <Container fluid>
                <Navbar.Brand as={NavLink} to="/">
                    <FaLaptopCode className="me-2" />
                    CodeLab
                </Navbar.Brand>

                <Navbar.Toggle aria-controls="menu-codelab" />

                <Navbar.Collapse id="menu-codelab">
                    <Nav className="ms-auto">

                        <Nav.Link as={NavLink} to="/" end>
                            Início
                        </Nav.Link>

                        <Nav.Link as={NavLink} to="/programacao">
                            Programação
                        </Nav.Link>

                        <Nav.Link as={NavLink} to="/poo">
                            POO
                        </Nav.Link>

                        <Nav.Link as={NavLink} to="/bases-dados">
                            Bases de dados
                        </Nav.Link>

                        <Nav.Link as={NavLink} to="/ligacao-bd">
                            Ligação a BD
                        </Nav.Link>

                        <Nav.Link as={NavLink} to="/desafios">
                            Desafios
                        </Nav.Link>

                        <Nav.Link as={NavLink} to="/laboratorio-pap">
                            Laboratório PAP
                        </Nav.Link>

                        <Nav.Link as={NavLink} to="/progresso">
                            O meu progresso
                        </Nav.Link>

                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar >
    );
};

export default MenuNavegacao;