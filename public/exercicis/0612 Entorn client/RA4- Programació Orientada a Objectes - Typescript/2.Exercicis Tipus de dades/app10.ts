// Crea un type alias amb el nom de UserName de tipus string i crea una variable amb el alias creat i assigna-li un valor. Intenta fer un console.log de la variable creada.

// Defineix un 'type alias' anomenat 'UserName'.
// Aquest alias és simplement un altre nom per al tipus 'string'.
type UserName = string;

// Declara una variable anomenada 'myUserName' utilitzant el 'type alias' 'UserName'.
// Li assigna el valor de cadena "David".
const myUserName: UserName = "David";

// Imprimeix el valor de la variable 'myUserName' a la consola.
console.log(myUserName);