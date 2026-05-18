let clientes = [
    {cedula: "123456789", nombre: "Juan", edad: 20},
    {cedula: "987654321", nombre: "Elias", edad: 50},
    {cedula:"111111111", nombre:"Mario", edad: 22}
];

function mostrarClientes(){
    let cmpTabla = document.getElementById("tablaClientes");
    let contenidoTabla = "<table><tr>"+
    "<th>Cedula</th>"+
    "<th>Nombre</th>"+
    "<th>Edad</th>"+
    "</tr>";
    let elementoCliente;
    for(i=0; i<clientes.length; i++){
        elementoCliente = clientes[i];
        contenidoTabla += 
        "<tr>"+
        "<td>"+elementoCliente.cedula+"</td>"+
        "<td>"+elementoCliente.nombre+"</td>"+
        "<td>"+elementoCliente.edad+"</td>"+
        "</tr>"
    }
    contenidoTabla += "</table>";
    cmpTabla.innerHTML = contenidoTabla;
}