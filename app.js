let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;
let maximosIntentos = 3;

console.log(numeroSecreto);

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    console.log(intentos);
    if (numeroDeUsuario < 1 || numeroDeUsuario > numeroMaximo) {
        asignarTextoElemento('p', `El valor ingresado debe estar entre 1 y ${numeroMaximo}: vuelve a digitarlo`);
        limpiarCaja();
    } else {
    
        if (numeroDeUsuario === numeroSecreto) {
            asignarTextoElemento('p',`Acertaste el número en ${intentos} ${(intentos === 1) ? 'vez' : 'veces'}`);
            document.getElementById('imgIa').src = 'img/ia9.png';
            document.getElementById('intentar').setAttribute('disabled', 'true');
            document.getElementById('reiniciar').removeAttribute('disabled');
        } else {
            if (intentos < maximosIntentos) {
                    //El usuario no acertó.
                    if (numeroDeUsuario > numeroSecreto) {
                        asignarTextoElemento('p','El número secreto es menor');
                    } else {
                        asignarTextoElemento('p','El número secreto es mayor');
                    }
                    intentos++;
                    limpiarCaja();
                } else {
                    asignarTextoElemento('p', 'Has perdido');
                    document.getElementById('reiniciar').removeAttribute('disabled');
                    document.getElementById('intentar').setAttribute('disabled', 'true');
                    document.getElementById('imgIa').src = 'img/ia8.png';
                }
                return;
            }
        }
    }


function limpiarCaja() {
    document.querySelector('#valorUsuario').value = '';
}

function generarNumeroSecreto() {
    let numeroGenerado =  Math.floor(Math.random()*numeroMaximo)+1;
    
    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
    //Si ya sorteamos todos los números
    if (listaNumerosSorteados.length ==  numeroMaximo) {
        asignarTextoElemento('p', 'YA TODO')
    } else {

        //Si el número generado está incluido en la lista
        if (listaNumerosSorteados.includes(numeroGenerado)) {
            return generarNumeroSecreto();
        } else {
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}


function condicionesIniciales() {
    asignarTextoElemento('h1','Juego del número secreto!');
    asignarTextoElemento('p', `Indica un número del 1 al ${numeroMaximo}`);
    document.getElementById('imgIa').src = 'img/ia4.png';
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}

function reiniciarJuego() {
    //limpiar caja
    limpiarCaja();
    //Indicar mensaje de intervalo de números 
    //Generar el número aleatorio
    //Inicializar el número intentos
    condicionesIniciales();
    //Deshabilitar el botón de nuevo juego
    document.querySelector('#reiniciar').setAttribute('disabled','true');
    document.getElementById('intentar').removeAttribute('disabled');
    
}

condicionesIniciales();