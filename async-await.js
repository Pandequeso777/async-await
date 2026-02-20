// aplicativo que crea usuario y el usuario debe tener compras añadidas que al final se sumen y se muestren sumadas en una factura final
// función para crear un usuario
function crearUsuario(nombre) {
    return new Promise((resolve, reject) => { 
        setTimeout(() => {
            if (nombre) {
                resolve({ id: 1, nombre: nombre }); 
            } else 
                reject (new Error("El nombre es requerido para crear un usuario"));
        }, 1000);                     
    });
}

// función para añadir compras al usuario
function añadircompras (){
    return new Promise((resolve, reject) => {
    })
}