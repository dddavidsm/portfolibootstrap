// 2. Crea un type alias per a un objecte que representi un usuari amb les següents atributs: id (number) nom (string) email (string). Després, crea un array d'usuaris utilitzant aquest type alias i una funció que accepti un usuari i retorni un string amb el seu nom i correu.

type Usuari = {
  id: number;
  nom: string;
  email: string;
};

const usuaris: Usuari[] = [
  { id: 1, nom: 'Maria García', email: 'maria@example.com' },
  { id: 2, nom: 'Joan Martínez', email: 'joan@example.com' },
  { id: 3, nom: 'Anna López', email: 'anna@example.com' }
];

function formatUsuari(usuari: Usuari): string {
  return `${usuari.nom} (${usuari.email})`;
}

usuaris.forEach(usuari => {
  console.log(formatUsuari(usuari));
});
