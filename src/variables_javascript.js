const buttonform = document.getElementById("buttonform");
const datatype = document.getElementById("datatype");
const buttonCheck = document.getElementById("buttonCheck");
const datatype_practice = document.getElementById("datatype_practice");
const comparadorForm = document.getElementById("comparadorForm");
const resultadocomparador = document.getElementById("resultadocomparador");

buttonform.addEventListener("click", function(event) {
    event.preventDefault();

    let tipo1 = "Hola";
    let tipo2 = 1998;
    let tipo3 = true;

    datatype.innerHTML = `
    El tipo1 es: <b>${typeof tipo1}</b> <br>
    El tipo2 es: <b>${typeof tipo2}</b> <br>
    El tipo3 es: <b>${typeof tipo3}</b> <br>`
    ;
});

buttonCheck.addEventListener("click", function(event) {
    const dato1_value = document.getElementById("dato1").value;
    const dato2_value = document.getElementById("dato2").value;

    let dato1, dato1_tipo;
    let dato2, dato2_tipo;

    if (!isNaN(dato1_value) && dato1_value.trim() !== "") {
        dato1 = Number(dato1_value);
        dato1_tipo = typeof dato1;
    } else {
        dato1 = dato1_value;
        dato1_tipo = typeof dato1;
    }

    datatype_practice.innerHTML = ` 
    El dato1 es: ${dato1_tipo} <br>
    El dato2 es: ${dato2_tipo}
    `;
});

function sumar(){
    number1 = parseInt(document.getElementById("number1").value);
    number2= parseInt(document.getElementById("number2").value);
    console.log(number1);

    resultado = number1 + number2;
    document.getElementById("resultado").value = resultado;
}
function restar(){
    number1 = parseInt(document.getElementById("number1").value);
    number2= parseInt(document.getElementById("number2").value);
    console.log(number1);

    resultado = number1 - number2;
    document.getElementById("resultado").value = resultado;
}

function multiplicar(){
    number1 = parseInt(document.getElementById("number1").value);
    number2= parseInt(document.getElementById("number2").value);
    console.log(number1);

    resultado = number1 * number2;
    document.getElementById("resultado").value = resultado;
}

function dividir(){
    number1 = parseInt(document.getElementById("number1").value);
    number2= parseInt(document.getElementById("number2").value);
    console.log(number1);

    resultado = number1 / number2;
    document.getElementById("resultado").value = resultado;
}

comparadorForm.addEventListener("submit", function(event) {
    event.preventDefault();
    let mensaje = "";
    comparador1 = document.getElementById("comparador1").value;
    comparador2 = document.getElementById("comparador2").value;

    // Comparación de Valor
    if (comparador1 == comparador2) {
        mensaje += "Los valores son iguales. <br>";
    } else {
        mensaje += "Los valores son diferentes. <br>";
    }
    if (comparador1 === comparador2) {
        mensaje += "Los valores y tipos son iguales. <br>";
    } else {
        mensaje += "Los valores o tipos son diferentes. <br>";
    }

    // Comparación por mayor o menor que

    if (comparador1 > comparador2) {
        mensaje += "El primer valor es mayor que el segundo. <br>";
    } else {
        mensaje += "El primer valor es menor que el segundo. <br>";
    }
    resultadocomparador.innerHTML = mensaje;
});

function ejecutarFor(){
    const input = parseInt(document.getElementById("inputFor").value);
    const etiqueta = document.getElementById("resultadoFor");
    etiqueta.innerHTML = "";
    for (let i = 0; i < input; i++) {
        etiqueta.innerHTML += "Este es el ciclo N°: ${i} <br>";
    }
}

function iniciarWhile(){
    const input = parseInt(document.getElementById("inputWhile").value);
    const etiqueta = document.getElementById("resultadoWhile");
    etiqueta.innerHTML = "";
    contador = 1;

    intervalo = setInterval(() => {
        if(contador <= input){
            etiqueta.innerHTML += '|${contador}';
            contador++;
        }else{
            clearInterval(intervalo);
        }
    }, 2000);
}


async function traermisCursos(params) {
    await fetch("api.json")
    .then(respuesta => respuesta.json())
    .then(data => {
        const etiqueta = document.getElementById("resultadoFunciones");
        etiqueta.innerHTML = "";

        data.forEach(curso => {
            const p = document.createElement("p");
            p.innerHTML = `${curso.id}: ${curso.titulo} - Temas: ${curso.temas}`;
            etiqueta.appendChild(p);
        });
    })
    .catch(error => {
        etiqueta.innerHTML = "Error al obtener los datos.";
    });
}

function crearDiv() {
    const contenedor = document.getElementById("DOM");

    const newDIV = document.createElement("div");
    newDIV.id  = "div generado";
    const p = document.createElement("p");
    const br = document.createElement("br");

    p.innerHTML = "Soy un div creado desde el DOM de Javascript"

    newDIV.style.padding = "5px";
    newDIV.style.margin = "10px 0";
    newDIV.style.backgroundColor = "#f0f0f0";
    newDIV.appendChild(p);
    contenedor.appendChild(newDIV);

}

function eliminarDiv() {
    const tarjeta = document.getElementById("divgenerado");
    if (tarjeta) {
        tarjeta.remove();
    }
}

