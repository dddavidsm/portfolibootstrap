import { Navbar, Nav, NavDropdown, Container, Form } from 'react-bootstrap';
import modules from '../data/modules';

interface NavbarProps {
  darkMode: boolean;
  toggleDark: () => void;
  navigate: (modulId: string, raId: string) => void;
  goHome: () => void;
}

// Le cambiamos el nombre a AppNavbar para que no choque con el Navbar de Bootstrap
export default function AppNavbar({ darkMode, toggleDark, navigate, goHome }: NavbarProps) {
  return (
    <Navbar expand="lg" className="bg-body-tertiary shadow-sm" sticky="top">
      <Container fluid>
        <Navbar.Brand 
          as="span" 
          className="fw-bold" 
          style={{ cursor: 'pointer' }} 
          onClick={goHome}
        >
          DAW Portfolio
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="navbar-nav" />

        <Navbar.Collapse id="navbar-nav">
          <Nav className="me-auto">
            {modules.map((modul) => (
              <NavDropdown title={modul.name} key={modul.id} id={`dropdown-${modul.id}`}>
                {modul.ras.map((ra) => (
                  <NavDropdown.Item 
                    key={ra.id} 
                    onClick={() => navigate(modul.id, ra.id)}
                  >
                    {ra.name}
                  </NavDropdown.Item>
                ))}
              </NavDropdown>
            ))}
          </Nav>

          <Form className="ms-3 d-flex align-items-center">
            <Form.Check
              type="switch"
              id="darkModeSwitch"
              label={darkMode ? '🌙' : '☀️'}
              checked={darkMode}
              onChange={toggleDark}
            />
          </Form>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}