//1.	Cambia el contenido de la etiqueta h1 con document.querySelector y asigna el siguiente texto: "Hora del Desafío".
function cambiarTitulo(){
    let titulo=document.querySelector('h1');
    titulo.innerHTML='Hora del Desafío';
}
//2.	Crea una función que muestre en la consola el mensaje "El botón fue clicado" siempre que se presione el botón "Console".
function mostrarMensaje(){
    console.log('El botón fue clicado');
}
//3.	Crea una función que se ejecute cuando se haga clic en el botón "funcion", preguntando el
//  nombre de una ciudad de Brasil. Luego, muestra una alerta con el mensaje concatenando la respuesta con 
// el texto: "Estuve en {ciudad} y me acordé de ti".
function preguntarCiudad(){
    let ciudad=prompt('¿Cuál es una ciudad de Brasil?');
    alert('Estuve en '+ciudad+' y me acordé de ti');
}
//4.	Crea una función que muestre una alerta con el mensaje: "Yo amo JS" siempre que se presione el botón "Alerta".
function mostrarAlerta(){
    alert('Yo amo JS');
}
//5.	Al hacer clic en el botón "suma", pide 2 números y muestra el resultado de la suma en una alerta.
function sumarNumeros(){
    let numero1= parseFloat(prompt('Ingresa el primer número'));
    let numero2= parseFloat(prompt('Ingresa el segundo número'));
    let suma=numero1+numero2;
    alert('El resultado de la suma es: '+suma);
}
