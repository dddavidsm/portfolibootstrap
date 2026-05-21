import { Container} from 'react-bootstrap';

export default function Footer() {
const currentYear = new Date().getFullYear();

return ( 
  <footer className="bg-dark text-light py-4 mt-auto border-top border-secondary">
    <Container className="text-center">
      <p className="mb-0 fw-bold">
        @ {currentYear} David Sánchez Mora - 2n DAW
      </p>
      <p className="small text-secondary mt-1 mb-0">
        Desenvolupament d'Aplicacions web
      </p>
    </Container>

  </footer>
)

}