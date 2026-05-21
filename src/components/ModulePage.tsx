import { useState } from 'react';
import { Container, Button, Alert, Row, Col, Card } from 'react-bootstrap';
import modules from '../data/modules';
import type { Activity } from '../data/modules';
import ActivityModal from './ActivityModal';

// Tipado de los datos que nos llegan desde App.tsx
interface ModulePageProps {
  modulId: string;
  raId: string;
  goHome: () => void;
}

// Subcomponente de la tarjeta (separado para no ensuciar el código principal)
function ActivityCard({ activity, onClick }: { activity: Activity, onClick: () => void }) {
  const hasPreview = Boolean(activity.path || activity.video);

  return (
    <Card className="h-100 shadow-sm border-0">
      
      {/* Si tenemos imagen la ponemos, si no, un placeholder gris por defecto */}
      {activity.screenshot ? (
        <Card.Img variant="top" src={activity.screenshot} alt={activity.title} style={{ height: '160px', objectFit: 'cover', objectPosition: 'top' }} />
      ) : (
        <div className="bg-secondary bg-opacity-10 d-flex align-items-center justify-content-center" style={{ height: '160px' }}>
          <span className="text-muted small">Sense previsualització</span>
        </div>
      )}
      
      <Card.Body>
        <Card.Title className="fs-6 fw-bold">{activity.title}</Card.Title>
        <Card.Text className="text-muted small">{activity.description}</Card.Text>
      </Card.Body>
      
      <Card.Footer className="bg-transparent border-0 pb-3">
        {/* Permitimos abrir si hay HTML (path) o vídeo */}
        <Button variant="primary" className="w-100 rounded-pill" disabled={!hasPreview} onClick={onClick}>
          {hasPreview ? '🔍 Veure pràctica' : 'Sense preview'}
        </Button>
      </Card.Footer>

    </Card>
  );
}

// COMPONENTE PRINCIPAL 
export default function ModulePage({ modulId, raId, goHome }: ModulePageProps) {
  
  // Aquí guardamos la práctica clicada para mandársela al modal
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null);

  // Buscamos en el JSON el módulo y RA que tocan
  const modul = modules.find((m) => m.id === modulId);
  const ra = modul?.ras.find((r) => r.id === raId);

  // Control de errores por si peta el ID o no existe
  if (!modul || !ra) {
    return <Alert variant="danger" className="m-4">Error: Mòdul o RA no trobat.</Alert>;
  }

  return (
    <Container fluid className="py-4 d-flex flex-column flex-grow-1">
      
      {/* Cabecera */}
      <div className="d-flex align-items-center gap-3 mb-4">
        <Button variant="outline-secondary" onClick={goHome}>← Tornar</Button>
        <h2 className="mb-0 text-primary">{ra.name}</h2>
      </div>

      
      {/* Si el RA está vacío avisamos, si no, pintamos las tarjetas */}
      {ra.activities.length === 0 ? (
        <Alert variant="info">Encara no hi ha activitats per aquest RA.</Alert>
      ) : (
        // Grid responsive: 1 col en móvil, 4 en PC
        <Row xs={1} sm={2} md={3} lg={4} className="g-4">
          
          {ra.activities.map((activity) => (
            <Col key={activity.id}>
              <ActivityCard 
                activity={activity} 
                onClick={() => setSelectedActivity(activity)} 
              />
            </Col>
          ))}
          
        </Row>
      )}

      {/* El modal está "escondido" escuchando, le pasamos los datos y la función para cerrarse */}
      <ActivityModal activity={selectedActivity} onClose={() => setSelectedActivity(null)} />
      
    </Container>
  );
}