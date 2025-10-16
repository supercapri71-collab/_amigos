let amigos = [
    { nombre: "Juan     ", edad: 25 },
    { nombre: "Moises   ", edad: 19 },
    { nombre: "Fernando ", edad: 45 },
    { nombre: "Ericka   ", edad: 28 },
    { nombre: "James    ", edad: 21 },
    { nombre: "Raul     ", edad: 60 },
    { nombre: "Luis     ", edad: 20 }
]
let esNuevo = false;
let valorNombre;
let valorEdad, mayor, menor = 0;
let nombreMayor, nombreMenor = ""

mostrarAmigos = function () {
    let cmpTabla = document.getElementById("tablaAmigos");
    let contenidoTabla = "<table><tr>" +
        "<th>EDAD</th>" +
        "<th>NOMBRE</th>" +
        "</tr>";
    let elementoAmigo;
    for (let i = 0; i < amigos.length; i++) {
        elementoAmigo = amigos[i];
        contenidoTabla += "<tr><td>" + elementoAmigo.edad + "</td>"

            + "<td>" + elementoAmigo.nombre.toUpperCase() + "</td >"
            + "</tr>";
    }
    contenidoTabla += "</table>";
    cmpTabla.innerHTML = contenidoTabla;
}

agregarCliente = function (cliente) {
    let resultado;
    resultado = buscarCliente(amigos.nombre);
    if (resultado == null) {
        amigos.push(cliente);
        mostrarAmigos();
        alert("Empleado agregado Correctamente");
    } else {
        alert("Ya existe mi amigo " + cliente.nombre);
    }
}
crearCliente = function () {
    let valorNombre = recuperarTexto("txtNombre");
    let valorSueldo = recuperarInt("txtEdad");
    let nuevoCliente = {};
    nuevoCliente.nombre = valorNombre;
    nuevoCliente.edad = valorEdad;
    mostrarAmigos();
}

buscarCedula = function () {
    let cliente = buscarCliente(valorNombre);
    if (cliente == null) {
        alert("Cliente no encontrado");
    } else {
        mostrarTextoEnCaja("txtNombre", cliente.nombre);
        mostrarTextoEnCaja("txtSueldo", cliente.edad);
        habilitarComponente("txtNombre");
        habilitarComponente("txtEdad");
        habilitarComponente("btnGuardar");
        deshabilitarComponente("btnNuevo");
        esNuevo = false;
    }
}
guardaCambios = function () {
    let valorNombre = recuperarTexto("txtNombre");
    let valorEdad = recuperarInt("txtEdad");
    if (valorNombre.length < 4) {
        esNuevo = false;
        mostrarTexto("lblErrorCedula", "Nombre NO VALIDO");
    }
    valorNombre = valorNombre.toUpperCase();
    mostrarTextoEnCaja("txtNombre", valorNombre);

    if (valorNombre.length < 4) {
        esNuevo = false;
        mostrarTexto("lblErrorNombre", "Longitud del nombre NO VALIDA");
        alert(esNuevo + "nombre");
    }
    if (valorEdad < 0 || valorEdad > 1001) {
        esNuevo = false;
        mostrarTexto("lblErrorSueldo", "El valor del sueldo debe estar entre 400 y 5000");
        alert(esNuevo + "sueldo");
    }

    if (esNuevo == true) {
        let nuevoCliente = {};
        nuevoCliente.nombre = valorNombre;
        nuevoCliente.edad = valorEdad;
        agregarCliente(nuevoCliente);
        mostrarAmigos();
        limpiar();
        empleado();
        habilitarComponente("btnNuevo");
    } else {
        nuevoCliente.nombre = valorNombre;
        nuevoCliente.edad = valorEdad;
        modificaCliente();
        mostrarClientes();
        alert("EMPLEADO MODIFICADO EXITOSAMENTE");
        habilitarComponente("btnNuevo");
    }
}

modificaCliente = function (cliente) {
    let clienteE = buscarCliente(amigos.cedula);
    if (clienteE != null) {
        clienteE.nombre = amigos.nombre;
        clienteE.edad = amigos.edad;
    }
}
empleado = function () {
    mostrarComponente("divEmpleado");
    mostrarAmigos();
    deshabilitarComponente("txtNombre");
    deshabilitarComponente("txtEdad");
    deshabilitarComponente("btnGuardar");
}

limpiar = function () {
    mostrarTextoEnCaja("txtNombre", "");
    mostrarTextoEnCaja("txtEdad", "");
    deshabilitarComponente("btnGuardar");

}
ejecutaNuevo = function () {
    limpiar();
    habilitarComponente("txtNombre");
    habilitarComponente("txtEdad");
    habilitarComponente("btnGuardar");
    deshabilitarComponente("btnNuevo");
    esNuevo = true;
    crearCliente();
    return esNuevo;
}

buscarMayor = function () {
    let elementoAmigo;
    let cmpTabla = document.getElementById("tablaAmigos");
    elementoAmigo = amigos[0];
    nombreMayor = elementoAmigo.nombre;
    nombreMenor = elementoAmigo.nombre;
    mayor = elementoAmigo.edad;
    menor = elementoAmigo.edad;
    for (i = 0; i < amigos.length; i++) {
        elementoAmigo = amigos[i];
        if (mayor>elementoAmigo.edad) {
            mayor = elementoAmigo.edad;
            nombreMayor = elementoAmigo.nombre;
        }
    }
    for (i = 0; i < amigos.length; i++) {
        elementoAmigo = amigos[i];
        if (menor <= elementoAmigo.edad) {
            menor = elementoAmigo.edad;
            nombreMenor = elementoAmigo.nombre;
        }
        mostrarTexto("nomMayor", nombreMayor);
        mostrarTexto("txtMayor", mayor);
        mostrarTexto("nomMenor", nombreMenor);
        mostrarTexto("txtMenor", menor);
    }
}
buscarCliente = function (nombre) {
    let elementoEmpleado;
    let clienteEncontrado = null;
    for (i = 0; i < amigos.length; i++) {
        elementoEmpleado = amigos[i];
        if (elementoEmpleado.nombre == nombre) {
            clienteEncontrado = elementoEmpleado;
            alert(clienteEncontrado);
            return clienteEncontrado;
            break;
        }
    }
}
