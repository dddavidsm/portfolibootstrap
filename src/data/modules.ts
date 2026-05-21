// Tipus TypeScript per a activitats i mòduls
export interface Activity {
  id: number;
  title: string;
  description: string;
  path: string | null;
  screenshot?: string | null;
  video?: string | null;
}

export interface Ra {
  id: string;
  name: string;
  activities: Activity[];
}

export interface Module {
  id: string;
  name: string;
  ras: Ra[];
}

// Dades dels mòduls i activitats del curs
const modules: Module[] = [
  {
    id: '0612',
    name: '0612 Entorn Client',
    ras: [
      {
        id: 'ra1-ra2',
        name: 'RA1 i RA2 - Javascript',
        activities: [
          {
            id: 1,
            title: 'PR00 - Exercicis inicials',
            description: 'FizzBuzz, anagrama, Fibonacci, números primos...',
            path: '/exercicis/0612 Entorn client/RA1 i RA2-Javascript/PR00-Pràctica inicial/Ejercicis per pràcticar (1).html',
            screenshot: '/screenshots/0612-ra1-pr00.png'
          },
          {
            id: 2,
            title: 'PR01 - Connecta 4',
            description: 'Joc del Connecta 4 amb JavaScript pur',
            path: '/exercicis/0612 Entorn client/RA1 i RA2-Javascript/PR01-Connecta 4/PR01-Connecta-4 (1).html',
            screenshot: '/screenshots/0612-ra1-pr01.png'
          },
          {
            id: 3,
            title: 'PR02 - Sopa de Lletres',
            description: 'Cerca horitzontal, vertical i diagonal',
            path: '/exercicis/0612 Entorn client/RA1 i RA2-Javascript/PR02-Sopa de lletres/PR02-Sopa-de-lletres.html',
            screenshot: '/screenshots/0612-ra1-pr02.png'
          },
          {
            id: 4,
            title: 'PR03 - Piles i Cues',
            description: 'Estructures de dades: Pila i Cua',
            path: '/exercicis/0612 Entorn client/RA1 i RA2-Javascript/PR03-Piles i Cues/index.html',
            screenshot: '/screenshots/0612-ra1-pr03.png'
          },
          {
            id: 5,
            title: 'PR04 - Simon',
            description: 'Joc de memòria Simon amb seqüències de colors',
            path: '/exercicis/0612 Entorn client/RA1 i RA2-Javascript/PR04-Simon/simon (1).html',
            screenshot: '/screenshots/0612-ra1-pr04.png'
          }
        ]
      },
      {
        id: 'ra3-ra6',
        name: 'RA3-RA6 BOM DOM i Esdeveniments',
        activities: [
          {
            id: 1,
            title: 'PR01 - DOM bàsic',
            description: 'Manipulació d\'enllaços amb querySelector',
            path: '/exercicis/0612 Entorn client/RA3-RA5-RA6-BOM-DOM-Esdeveniments/Pr01-Exercici 1/ex1/indexex1.html',
            screenshot: '/screenshots/0612-ra3-ex1.png'
          },
          {
            id: 2,
            title: 'PR02 - Mostrar contingut',
            description: 'Toggle de contingut ocult amb events',
            path: '/exercicis/0612 Entorn client/RA3-RA5-RA6-BOM-DOM-Esdeveniments/Pr02-Exercici 2/indexex2.html',
            screenshot: '/screenshots/0612-ra3-ex2.png'
          },
          {
            id: 3,
            title: 'PR03 - Afegir elements',
            description: 'Afegir elements a una llista dinàmicament',
            path: '/exercicis/0612 Entorn client/RA3-RA5-RA6-BOM-DOM-Esdeveniments/Pr03 Exercici 3/M06_UF3_PR03 (1).html',
            screenshot: '/screenshots/0612-ra3-ex3.png'
          },
          {
            id: 4,
            title: 'PR04 - Mostrar/Ocultar seccions',
            description: 'Toggle de seccions amb canvi de text',
            path: '/exercicis/0612 Entorn client/RA3-RA5-RA6-BOM-DOM-Esdeveniments/Pr04 Exercici 4/indexex4.html',
            screenshot: '/screenshots/0612-ra3-ex4.png'
          },
          {
            id: 5,
            title: 'PR05 - Informació d\'events',
            description: 'Captura d\'events de ratolí i teclat',
            path: '/exercicis/0612 Entorn client/RA3-RA5-RA6-BOM-DOM-Esdeveniments/Pr05 Exercici 5/indexex5.html',
            screenshot: '/screenshots/0612-ra3-ex5.png'
          },
          {
            id: 6,
            title: 'PR06 - Zones de pantalla',
            description: 'Detectar zona on es fa clic',
            path: '/exercicis/0612 Entorn client/RA3-RA5-RA6-BOM-DOM-Esdeveniments/Pr06 Exercici 6/indexex6.html',
            screenshot: '/screenshots/0612-ra3-ex6.png'
          },
          {
            id: 7,
            title: 'PR07 - Comptador de caràcters',
            description: 'Textarea amb límit de 100 caràcters',
            path: '/exercicis/0612 Entorn client/RA3-RA5-RA6-BOM-DOM-Esdeveniments/Pr07 Exercici 7/indexex7.html',
            screenshot: '/screenshots/0612-ra3-ex7.png'
          },
          {
            id: 8,
            title: 'PR08 - Validació de contrasenya',
            description: 'Formulari de registre amb validació en temps real',
            path: '/exercicis/0612 Entorn client/RA3-RA5-RA6-BOM-DOM-Esdeveniments/Pr08 Validació de contrasenya/indexex8.html',
            screenshot: '/screenshots/0612-ra3-ex8.png'
          },
          {
            id: 9,
            title: 'PR09 - Joc de la Vida',
            description: 'Joc de Conway (projecte Vite)',
            path: '/exercicis/0612 Entorn client/RA3-RA5-RA6-BOM-DOM-Esdeveniments/Pr09-Joc de la vida/dist/index.html',
            screenshot: '/screenshots/0612-ra3-pr09.png'
          },
          {
            id: 10,
            title: 'PR10 - Kanban',
            description: 'Tauler Kanban amb Drag & Drop',
            path: '/exercicis/0612 Entorn client/RA3-RA5-RA6-BOM-DOM-Esdeveniments/PR10-Kanban/indexex10.html',
            screenshot: '/screenshots/0612-ra3-pr10.png'
          },
          {
            id: 11,
            title: 'PR11 - Joc de les Amazones',
            description: 'Tauler 10x10 (projecte Vite)',
            path: '/exercicis/0612 Entorn client/RA3-RA5-RA6-BOM-DOM-Esdeveniments/PR11-Joc de les Amazones/dist/index.html',
            screenshot: '/screenshots/0612-ra3-pr11.png'
          }
        ]
      },
      {
        id: 'ra4',
        name: 'RA4 - Programació Orientada a Objectes',
        activities: [
          {
            id: 1,
            title: 'PR01 - Exercicis de tipus de dades',
            description: 'Enums, genèrics, type alias en TypeScript',
            path: '/exercicis/0612 Entorn client/RA4- Programació Orientada a Objectes - Typescript/2.Exercicis Tipus de dades/app12.ts',
            screenshot: '/screenshots/typescript.png'
          },
          {
            id: 2,
            title: 'PR02 - Mòduls i workspaces',
            description: 'Importació i exportació de mòduls TypeScript',
            path: '/exercicis/0612 Entorn client/RA4- Programació Orientada a Objectes - Typescript/3.Mòduls i workspaces/App.ts',
            screenshot: '/screenshots/typescript.png'
          },
          {
            id: 3,
            title: 'PR03 - Classes i interfícies',
            description: 'Conductor, Rectangle, Cercle, Perimetrable',
            path: '/exercicis/0612 Entorn client/RA4- Programació Orientada a Objectes - Typescript/4.Exercicis Classes i interfícies/Conductor.ts',
            screenshot: '/screenshots/typescript.png'
          }
        ]
      },
      {
        id: 'ra7',
        name: 'RA7 - Comunicació Asíncrona',
        activities: [
          {
            id: 1,
            title: 'PR01 - Web asíncrona',
            description: 'Desenvolupament d\'una web asíncrona',
            path: null,
            screenshot: '/screenshots/0612-ra7-pr01.png',
            video: '/screenshots/ra7-pr1.mp4'
          },
          {
            id: 2,
            title: 'PR02 - Mostra contingut d\'una API',
            description: 'Consum i representació de dades d\'API',
            path: '/exercicis/0612 Entorn client/RA7-Comunicació Asíncrona/Practica 1 - Mostra contingut d\'una API/dist/index.html',
            screenshot: '/screenshots/0612-ra7-pr02.png'
          }
        ]
      }
    ]
  },
  {
    id: '0615',
    name: '0615 Disseny d\'Interfícies',
    ras: [
      {
        id: 'ra1-ra2',
        name: 'RA1 Maquetació i RA2 HTML-CSS',
        activities: [
          {
            id: 1,
            title: 'P1 - Login Glassmorphism',
            description: 'Formulari de login amb efecte vidre i backdrop-filter',
            path: '/exercicis/0615 Disseny d\'interficies/RA1-Maquetació-RA2-HTML-CSS/P1-Primera maquetació/index (2).html',
            screenshot: '/screenshots/0615-ra1-p1.png'
          },
          {
            id: 2,
            title: 'P3 - Z-Index Glam Fashion',
            description: 'Layout de moda amb Z-Index i posicionament',
            path: '/exercicis/0615 Disseny d\'interficies/RA1-Maquetació-RA2-HTML-CSS/P3-Z-Index/index.html',
            screenshot: '/screenshots/0615-ra1-p3.png'
          },
          {
            id: 3,
            title: 'P4 - Flexbox',
            description: 'Layout responsive amb CSS Flexbox',
            path: '/exercicis/0615 Disseny d\'interficies/RA1-Maquetació-RA2-HTML-CSS/P4-Organització(Flex)/index (1).html',
            screenshot: '/screenshots/0615-ra1-p4.png'
          },
          {
            id: 4,
            title: 'P5 - Grid Exercicis 1-4',
            description: 'CSS Grid: templates, àrees i grid-column',
            path: '/exercicis/0615 Disseny d\'interficies/RA1-Maquetació-RA2-HTML-CSS/P5-Maquetació amb Grid/Grid1-2-3-4.html',
            screenshot: '/screenshots/0615-ra1-p5a.png'
          },
          {
            id: 5,
            title: 'P5 - Grid Mondrian',
            description: 'Composició artística estil Mondrian amb CSS Grid',
            path: '/exercicis/0615 Disseny d\'interficies/RA1-Maquetació-RA2-HTML-CSS/P5-Maquetació amb Grid/Grid5.html',
            screenshot: '/screenshots/0615-ra1-p5b.png'
          },
          {
            id: 6,
            title: 'P6 - Box Shadow',
            description: '9 exemples de box-shadow: hard, blur, inset, múltiples',
            path: '/exercicis/0615 Disseny d\'interficies/RA1-Maquetació-RA2-HTML-CSS/P6-Shadows/e.1.shadows/index.html',
            screenshot: '/screenshots/0615-ra1-p6a.png'
          },
          {
            id: 7,
            title: 'P6 - Text Shadow',
            description: 'Text-shadow amb Google Fonts: Monoton, Bungee, Codystar',
            path: '/exercicis/0615 Disseny d\'interficies/RA1-Maquetació-RA2-HTML-CSS/P6-Shadows/e.2.shadows/index.html',
            screenshot: '/screenshots/0615-ra1-p6b.png'
          },
          {
            id: 8,
            title: 'P7 - Transformacions E1',
            description: 'scaleX amb hover i transition de 2 segons',
            path: '/exercicis/0615 Disseny d\'interficies/RA1-Maquetació-RA2-HTML-CSS/P7-Transformacions i Transicions/e1/e1transforms.html',
            screenshot: '/screenshots/0615-ra1-p7e1.png'
          },
          {
            id: 9,
            title: 'P7 - Transformacions E2',
            description: 'Dos quadrats encadenats amb transition-delay',
            path: '/exercicis/0615 Disseny d\'interficies/RA1-Maquetació-RA2-HTML-CSS/P7-Transformacions i Transicions/e2/e2transforms.html',
            screenshot: '/screenshots/0615-ra1-p7e2.png'
          },
          {
            id: 10,
            title: 'P7 - Transformacions E3',
            description: 'scale i skew d\'imatges amb hover',
            path: '/exercicis/0615 Disseny d\'interficies/RA1-Maquetació-RA2-HTML-CSS/P7-Transformacions i Transicions/e3/e3transforms.html',
            screenshot: '/screenshots/0615-ra1-p7e3.png'
          },
          {
            id: 11,
            title: 'P7 - Transformacions E4',
            description: 'Quadrats imbricats amb rotate en cadena',
            path: '/exercicis/0615 Disseny d\'interficies/RA1-Maquetació-RA2-HTML-CSS/P7-Transformacions i Transicions/e4/e4transforms.html',
            screenshot: '/screenshots/0615-ra1-p7e4.png'
          },
          {
            id: 12,
            title: 'P7 - Transformacions E5',
            description: 'Obertura lateral amb transform-origin i quadrants de colors',
            path: '/exercicis/0615 Disseny d\'interficies/RA1-Maquetació-RA2-HTML-CSS/P7-Transformacions i Transicions/e5/e5transforms.html',
            screenshot: '/screenshots/0615-ra1-p7e5.png'
          }
        ]
      },
      {
      id: 'ra5',
        name: 'RA5 - Elements Multimèdia',
        activities: [
          {
            id: 1,
            title: 'PR01 - Visor d\'imatges',
            description: 'HTMLImageElement i Performance API',
            path: '/exercicis/0612 Entorn client/RA5-Elements Multimèdia, creació i integració/Pr01/dist/index.html',
            screenshot: '/screenshots/0612-ra5-pr01.png'
          },
          {
            id: 2,
            title: 'PR02 - SuperVideo + Galeria',
            description: 'Web Component <super-video>',
            path: '/exercicis/0612 Entorn client/RA5-Elements Multimèdia, creació i integració/Pr02/dist/index.html',
            screenshot: '/screenshots/0612-ra5-pr02.png'
          }
        ]
      },
      {
        id: 'ra5-ra6',
        name: 'RA5-RA6 Accessibilitat i Usabilitat Web',
        activities: [
          {
            id: 1,
            title: 'Ex1 - Layout Responsive',
            description: 'Grid responsive 320/768/1024px amb dark/light mode',
            path: '/exercicis/0615 Disseny d\'interficies/RA5-RA6-Accessibilitat i usabilitat web/exercici1 (1).html',
            screenshot: '/screenshots/0615-ra5-ex1.png'
          },
          {
            id: 2,
            title: 'Ex2 - Disseny Responsive complet',
            description: 'Web responsive amb header, nav, hero, contingut i sidebar',
            path: '/exercicis/0615 Disseny d\'interficies/RA5-RA6-Accessibilitat i usabilitat web/exercici2 (1).html',
            screenshot: '/screenshots/0615-ra5-ex2.png'
          }
        ]
      }
    ]
  }
];

export default modules;