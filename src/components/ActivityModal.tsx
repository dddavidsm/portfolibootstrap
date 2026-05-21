import { Modal, Button } from 'react-bootstrap';
import type { Activity } from '../data/modules';

// Props: la info de la práctica seleccionada y la función para cerrar el modal
interface ActivityModalProps {
  activity: Activity | null;
  onClose: () => void;
}

export default function ActivityModal({ activity, onClose }: ActivityModalProps) {
  
  // Si se  pasa una actividad, el modal se abre. Si es null, se esconde.
  const isOpen = activity !== null;

  return (
    // size="xl" para que se vea en grande y centered para que quede justo en medio
    <Modal show={isOpen} onHide={onClose} size="xl" centered>
      
      <Modal.Header closeButton>
        {/* Ponemos el título de la práctica. El ?? pone un texto por defecto si la variable viene vacía */}
        <Modal.Title>{activity?.title ?? 'Carregant...'}</Modal.Title>
      </Modal.Header>

      {/* Le damos una altura fija (75vh) para que el iframe tenga espacio de sobras para dibujarse */}
      <Modal.Body className="p-3" style={{ height: '75vh', backgroundColor: '#fff' }}>
        
        {/* Si la actividad tiene vídeo, priorizamos el reproductor; si no, usamos iframe */}
        {activity?.video ? (
          <video
            src={activity.video}
            controls
            style={{ width: '100%', height: '100%', objectFit: 'contain', backgroundColor: '#000' }}
          >
            El teu navegador no suporta la reproducció de vídeo.
          </video>
        ) : activity?.path ? (
          <iframe
            src={activity.path}
            width="100%"
            height="100%"
            style={{ border: 'none' }} // Quitamos el borde por defecto
            title={activity.title}
          />
        ) : (
          <div className="p-5 text-center text-muted d-flex h-100 align-items-center justify-content-center">
            <p>No hi ha cap fitxer associat a aquesta pràctica.</p>
          </div>
        )}

      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={onClose}>
          Tancar
        </Button>
      </Modal.Footer>

    </Modal>
  );
}