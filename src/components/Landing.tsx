import { Container, Row, Col, Button, Image, Badge, Card } from 'react-bootstrap';

export default function Landing() {
  return (
    // Usamos un Fragment (<>) porque React exige devolver siempre un único elemento padre
    <>
      
      
      {/* min-vh-100 asegura que ocupe toda la altura del monitor. d-flex centra el contenido */}
      <Container fluid className="min-vh-100 d-flex align-items-center py-5">
        <Row className="w-100 align-items-center justify-content-center px-3 px-md-5">
          
          {/* Ocupa 6 columnas en PC, 12 en móvil (se apila) */}
          <Col md={6} lg={5} className="text-center text-md-start mb-5 mb-md-0">
            <Badge bg="primary" className="mb-3 px-3 py-2 rounded-pill fs-6">
              Desenvolupador Full Stack
            </Badge>
            <h1 className="display-4 fw-bold mb-4 text-primary">
              David Sánchez
            </h1>
            <p className="lead mb-4">
              Estudiant de 2n de DAW i apassionat pel desenvolupament web. 
              M'especialitzo en crear solucions eficients i integrar eines d'intel·ligència 
              artificial per optimitzar els fluxos de treball. Aquest és el meu portfoli.
            </p>
            {/* Botón con scroll suave a la altura exacta de la ventana actual */}
            <Button 
              variant="primary" 
              size="lg" 
              className="px-5 rounded-pill shadow-sm"
              onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
            >
              Veure Habilitats
            </Button>
          </Col>

          {/*Ocupa 5 columnas en PC */}
          <Col md={5} lg={4} className="text-center">
            <Image
              src="/yo.png"
              alt="David Sánchez"
              fluid // Responsive automático para que no se desborde
              roundedCircle // Corte circular
              className="shadow-lg border border-4 border-primary"
              style={{ maxWidth: '500px', aspectRatio: '1/1', objectFit: 'cover' }}
            />
          </Col>

        </Row>
      </Container>


      {/* ==========================================
                  2. SECCIÓN HABILIDADES 
          ========================================== */}
      {/* Fondo gris de lado a lado con opacidad rebajada al 10% */}
      <div className="bg-secondary bg-opacity-10 py-5 border-top border-bottom">
        <Container className="py-5">
          <h2 className="text-center fw-bold mb-5 text-primary">Les meves Habilitats</h2>
          
          {/* 1 columna en móvil (xs), 3 en tablet/PC (md) */}
          <Row xs={1} md={3} className="g-4">
            
            <Col>
              {/* h-100 iguala la altura de todas las tarjetas de la fila */}
              <Card className="h-100 shadow-sm border-0 text-center p-3">
                <Card.Body>
                  <div className="fs-1 mb-3">💻</div>
                  <Card.Title className="fw-bold">Stack Tecnològic</Card.Title>
                  <Card.Text className="text-muted">
                    Domini d'entorns Front-end i Back-end, treballant principalment amb 
                    <strong> TypeScript, React, PHP i Laravel</strong> per construir aplicacions web robustes.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col>
              <Card className="h-100 shadow-sm border-0 text-center p-3">
                <Card.Body>
                  <div className="fs-1 mb-3">🤖</div>
                  <Card.Title className="fw-bold">Integració d'IA</Card.Title>
                  <Card.Text className="text-muted">
                    Altament enfocat en un flux de treball híbrid, utilitzant eines d'IA com 
                    <strong> Claude Opus 4.7, Gemini i GitHub Copilot</strong> per a la resolució complexa de problemes o metodologies de treball desactualitzades.
                  </Card.Text> 
                </Card.Body>
              </Card>
            </Col>

            <Col>
              <Card className="h-100 shadow-sm border-0 text-center p-3">
                <Card.Body>
                  <div className="fs-1 mb-3">⚙️</div>
                  <Card.Title className="fw-bold">Gestió de Projectes</Card.Title>
                  <Card.Text className="text-muted">
                    Capacitat per liderar el desenvolupament de programari intern, 
                    assumint el <strong>100% de la càrrega tècnica</strong> en aplicacions d'automatització.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

          </Row>
        </Container>
      </div>


      {/* ==========================================
          3. SECCIÓN AFICIONES (En Max y compañía)
          ========================================== */}
      <Container className="py-5 my-5">
        <Row className="align-items-center">
          
          {/* Foto de Max: 5 columnas */}
          <Col md={5} className="mb-4 mb-md-0 text-center">
            <Image
              src="/max.png"
              alt="El meu gos Max"
              fluid
              roundedCircle
              className="shadow shadow-lg border border-4 border-secondary"
              style={{ maxWidth: '250px', aspectRatio: '1/1', objectFit: 'cover' }}
            />
          </Col>

          {/* Textos: 7 columnas (diseño asimétrico intencionado 5+7=12) */}
          <Col md={7}>
            <h2 className="fw-bold mb-4 text-primary">Fora de la pantalla...</h2>
            <p className="lead mb-4">
              Més enllà del codi, el que realment m'ajuda a desconnectar i recarregar piles és:
            </p>
            {/* list-unstyled quita los típicos puntos negros de la lista HTML */}
            <ul className="list-unstyled fs-5">
              <li className="mb-3">
                👨‍👩‍👦 <strong>Família i amics:</strong> Passar temps de qualitat amb els meus, gaudint d'una bona conversa, un sopar o qualsevol pla junts.
              </li>
              <li className="mb-3">
                🐾 <strong>En Max:</strong> La companyia incondicional del meu gos (el protagonista de la foto de l'esquerra!).
              </li>
              <li className="mb-3">
                🎮 <strong>Videojocs:</strong> Submergir-me en un bon videojoc per desconnectar de la rutina i passar una bona estona.
              </li>
            </ul>
          </Col>
          
        </Row>
      </Container>
      
    </>
  );
}