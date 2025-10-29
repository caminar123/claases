let numeroSecreto=numerosecretoJuego();
let titulo =document.querySelector('h1');
titulo.innerHTML=('Juego del numero secreto');
let texto =document.querySelector('p');
texto.innerHTML=('Elige el numero secreto entre 1 y 10');
function numerosecretoJuego(){
     return(Math.floor(Math.random()*10)+1);
    

}
function seleccionarElemento(elemnto, texto){
let elementoSeleccionado=document.querySelector(elemnto);
elementoSeleccionado.innerHTML=(texto);
}
seleccionarElemento('h1', 'Juego del numero secreto');
seleccionarElemento('p', 'Elige el numero secreto entre 1 y 10');
seleccionarElemento('h2', 'Mi primer juego en JavaScript');
function numeroDEusuario(){
    let numeroUsuario=document.getElementById('Elige un numero entre 1 y 10');
    console.log(numeroUsuario);
    return parseInt(numeroUsuario);
}