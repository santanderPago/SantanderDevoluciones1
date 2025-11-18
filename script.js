// Función para formatear la fecha actual
function obtenerFechaActual() {
    const fecha = new Date();
    const opciones = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    return fecha.toLocaleDateString('es-MX', opciones);
}

// Función para generar código de rastreo
function generarCodigoRastreo() {
    const caracteres = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let codigo = '';
    for (let i = 0; i < 12; i++) {
        if (i > 0 && i % 4 === 0) {
            codigo += '-';
        }
        codigo += caracteres.charAt(Math.floor(Math.random() * caracteres.length));
    }
    return codigo;
}

// Actualizar la fecha y el código de rastreo cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('fecha').textContent = obtenerFechaActual();
    document.getElementById('codigoRastreo').textContent = generarCodigoRastreo();
});

