probarAtributos = function(){
    let persona = {
        nombre : "Luis",
        apellido : "Gomez",
        edad : 24,
        estaVivo : true
    }
    console.log(persona.nombre);
    console.log(persona.edad);
    if(persona.estaVivo == false){
        console.log("No");
    }else{
        console.log("Si");
    }
}

modificarAtributos=function(){
    let cuenta = {
        numero : "1234567890",
        saldo : 0.0
    }

    console.log(cuenta.saldo);
    cuenta.saldo = 100;
    cuenta.saldo += 10;
    console.log(cuenta.saldo);
}

crearCliente = function(){
    let cliente = {
        cedula : "123456789",
        nombre : "Carlos"
    }
}

probarIncrementar=function(){
    let cuenta = {
        numero : "123456789",
        saldo : 34.0,
    }
    incrementarSaldo(cuenta,100);
    console.log(cuenta.saldo);
}

incrementarSaldo=function(cuenta, monto){
    cuenta.saldo += monto;
}

probarMayor = function(){
    let per1 = {
        nombre: "Daniel",
        edad: 45
    }
    let per2 = {
        nombre: "Alfredo",
        edad: 48
    }
    let mayor;
    mayor = determinarMayor(per1, per2);
    if(mayor != null){
        console.log("El mayor es: " + mayor.nombre);
    }
}

determinarMayor = function(persona1, persona2){
    if(persona1.edad > persona2.edad){
        return persona1;
    }else if(persona2.edad > persona1.edad){
        return persona2;
    }else{
        return null;
    }
}