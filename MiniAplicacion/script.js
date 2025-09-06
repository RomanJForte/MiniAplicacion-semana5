document.getElementById("botonEnviar").addEventListener("click", function() {
  let nombre = document.getElementById("nombre").value.trim(); //guarda los nombres en la variable
  let edad = parseInt(document.getElementById("edad").value); //guarda los numeros

  if (nombre === "") {
    alert(" El nombre no puede estar vacio, escribe tu nombre. ");
    return;
  }

  if (isNaN(edad) || edad <= 0) {
    alert(" Ingresa una edad valida ");
    return;
  }

  let mensaje = (edad < 18) 
    ? `Hola ${nombre}, eres menor de edad.` 
    : `Hola ${nombre}, bienvenido/a.`;

  document.getElementById("mensaje").innerText = mensaje;
});


 let usuario = {
    nombre: nombre,
    edad: edad
  };

  console.log(" Objeto de usuario: ", usuario);
  console.log(" JSON de usuario: ", JSON.stringify(usuario));

  function guardarDatos(usuario) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(" ¡Los datos se guardaron! ");
      }, 2000);
    });
  }

  guardarDatos(usuario).then((mensaje) => {
    console.log(mensaje);
    document.getElementById("mensaje").innerText += "\n" + mensaje;
  });
