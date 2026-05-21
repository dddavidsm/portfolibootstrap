// Importamos el hook de memoria (useState) y las diferentes piezas del puzzle (componentes)
import { useState } from 'react';
import AppNavbar from './components/Navbar';
import Landing from './components/Landing';
import ModulePage from './components/ModulePage';
import Footer from './components/Footer';

export default function App() {
  

  // Guarda un true/false per saber si pintem la web de negre o de blanc amb useState
  const [darkMode, setDarkMode] = useState(false);
  
  // Guardem on està navegant l'usuari. Si estan a null, vol dir que estem a la portada
  const [currentModulId, setCurrentModulId] = useState<string | null>(null);
  const [currentRaId, setCurrentRaId] = useState<string | null>(null);

 
  // El menú cridarà aquesta funció passant-li el destí per "teletransportar-nos"
  const handleNavigate = (modulId: string, raId: string) => {
    setCurrentModulId(modulId);
    setCurrentRaId(raId);
  };

  

  // Funció per tornar a l'inici: simplement buidem la memòria d'on érem
  const handleGoHome = () => {
    setCurrentModulId(null);
    setCurrentRaId(null);
  };

  return (
    // min-vh-100 fa que l'alçada sigui sempre el 100% de la pantalla com a mínim.
    // L'operador ternari injecta les classes de Bootstrap del mode fosc o clar.
    <div className={`min-vh-100 d-flex flex-column ${darkMode ? 'bg-dark text-light' : 'bg-light text-dark'}`}>
      
      {/* EL MENÚ: Li passem (per Props) les funcions per poder canviar el color i navegar des d'allà dins */}
      <AppNavbar 
        darkMode={darkMode} 
        toggleDark={() => setDarkMode(!darkMode)} 
        navigate={handleNavigate} 
        goHome={handleGoHome} 
      />

     
      {currentModulId && currentRaId ? (
        <ModulePage 
          modulId={currentModulId} 
          raId={currentRaId} 
          goHome={handleGoHome} 
        />
      ) : (
        
        <Landing />
      )}

  
      <Footer />
      
    </div>
  );
}