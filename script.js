// =========================================================================
// BLOC 1: PRIMERS CONTACTES (SENSE VARIABLES)
// =========================================================================

// TASCA 1: Finestra emergent (alert)
btnT1.addEventListener('click', executarTasca1);

function executarTasca1() {
    window.alert("Hello World!");
}

// TASCA 2: Escriure un missatge fix a la consola
btnT2.addEventListener('click', executarTasca2);

function executarTasca2() {
    console.log("Hello World!");
}

// TASCA 3: Modificar text del DOM directament
btnT3.addEventListener('click', executarTasca3);

function executarTasca3() {
    outT3.textContent = "texto modificado desde JS";
}

// TASCA 4: Operació matemàtica directa al DOM
btnT4.addEventListener('click', executarTasca4);

function executarTasca4() {

    let suma = 15 + 27;

    outT4.textContent = suma;
}

// TASCA 5: Buidar un element del DOM
btnT5.addEventListener('click', executarTasca5);

function executarTasca5() {
    outT5.textContent = "";
}

// TASCA 6: Canviar propietat CSS directa (.style)
btnT6.addEventListener('click', executarTasca6);

function executarTasca6() {
    outT6.style.backgroundColor = "yellow";
    outT6.style.border = "3px solid purple";
    outT6.style.color = "red";
}


// =========================================================================
// BLOC 2: VARIABLES, TIPUS I LECTURA D'INPUTS
// =========================================================================

// TASCA 7: Crear una variable (const) i mostrar-la al DOM
btnT7.addEventListener('click', executarTasca7);

function executarTasca7() {

    let variable1 = 8
    outT7.textContent = "Mi numero favorito es el " + variable1 + " Porque lo llevaba kobe bryant";

}

// TASCA 8: Variable que canvia (let) - Comptador de clics
btnT8.addEventListener('click', executarTasca8);

    let contador = 0;
    //contador pasa a ser una variable global

function executarTasca8() {
    
    //contador = contador +1;
    //outT8.textContent = `Clicks: ${contador}`

    if (contador < 20){
        contador++;
    }
    else {
        outT8.textContent = `Clicks: ${contador} Has llegado al limite de clicks, reinicia la pagina o buscate una vida`;
        outT8.style.color = "red"
    }
     outT8.textContent = `Clics: ${contador}`;

}

// TASCA 9: Llegir una variable del DOM i mostrar-la al DOM
btnT9.addEventListener('click', executarTasca9);

function executarTasca9() {
    //LEER VALOR DEL INPUT INT9
    let dato = inT9.value;
    // METER VALOR INPUT EN OUT9
    outT9.textContent = dato

    //outT9.textContent = inT9.value
}

// TASCA 10: Llegir una variable i treure-la per consola
btnT10.addEventListener('click', executarTasca10);

function executarTasca10() {
    //LEER VALOR DEL INPUT INT9
    let dato1 = inT10.value;
    // METER VALOR CONSOLA
    console.log(dato1)

    //console.log(inT10.value};
}

// TASCA 11: Llegir una variable del DOM i mostrar el seu tipus
btnT11.addEventListener('click', executarTasca11);

function executarTasca11() {

    let dato = inT11.value;
    let tipoDato = typeof dato;
    outT11.textContent = tipoDato;

}

// TASCA 12: Llegir del DOM, convertir a número i mostrar nou tipus
btnT12.addEventListener('click', executarTasca12);

function executarTasca12() {

    let dato = inT12.value;
    let datoConvertido = Number(dato)
    let tipoDato = typeof datoConvertido
    outT12.textContent = tipoDato;
}

// TASCA 13: Llegir dues variables del DOM, sumar-les i mostrar resultat
btnT13.addEventListener('click', executarTasca13);

function executarTasca13() {

    // let num1 = Number (inT13A.value);
    // let num2 = Number (inT13B.value);
    // let suma = num1 + num2;
    // outT13.textContent = suma;

    let num1 = inT13A.value;
    let num2 = inT13B.value;
    let suma = Number (num1) + Number (num2);
    outT13.textContent = suma;
}


// =========================================================================
// BLOC 3: CONDICIONALS (PRESA DE DECISIONS)
// =========================================================================

// TASCA 14: Llegir edat i dir si és major o menor d'edat
btnT14.addEventListener('click', executarTasca14);

function executarTasca14() {

    let edad = inT14.value;
    
    if(edad >= 18){
        outT14.textContent = "Eres mayor de edad";
    }
    else{
        outT14.textContent = "Eres menor de edad";
    }      

}

// TASCA 15: Endevina el número secret (Igualtat estricte ===)
btnT15.addEventListener('click', executarTasca15);

function executarTasca15() {
    let numeroSecreto = 4;
    let numeroUsuario = inT15.value;

    if(numeroSecreto == numeroUsuario){
        outT15.textContent = "Has acertado";
    }
    else{
        outT15.textContent = "Has fallado";
    }

}

// TASCA 16: Llegir any de naixement i indicar generació
btnT16.addEventListener('click', executarTasca16);

function executarTasca16() {
    let ano = inT16.value;
    
       if(ano >= 2025){
        outT16.textContent = "eres gen beta";
    }
    else if(ano >=2013){
        outT16.textContent = "alfa";
    } 
        else if(ano >=1997){
        outT16.textContent = "z";
    } 
        else if(ano >=1981){
        outT16.textContent = "milenial";
    } 

    else{
        mensaje = "eres viejo";
    }

    outT16.textContent = mensaje;

}


// =========================================================================
// BLOC 4: BUCLES I ITERACIONS
// =========================================================================

// TASCA 17: Compte enrere per consola amb bucle for clàssic
btnT17.addEventListener('click', executarTasca17);

function executarTasca17() {
    let numero = inT17.value;
    for (let i = 0 ; i <= numero ; i++){
        console.log(i);
    }

}

// TASCA 18: Compte enrere per consola amb for...in i rang creat
btnT18.addEventListener('click', executarTasca18);

function executarTasca18() {
    let numero = inT18.value;
    for (let i = numero ; i >= 0 ; i--){
        console.log(i);
    }

}

// TASCA 19: Compte enrere al DOM sense setInterval
btnT19.addEventListener('click', executarTasca19);

function executarTasca19() {
    let numero = inT19.value;
    let mensaje = ""
    for (let i = numero ; i >= 0 ; i--){
        mensaje = mensaje + i;
    }
    outT19.textContent = mensaje;

}

  // let, variable que  cambia, const, variable que no cambia.
    // JavaScript es un lenguaje no tipado!!!