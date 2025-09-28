function mostrarRecordatorio(){
    let dia = document.getElementById("dia").value.trim().toLowerCase();
    let msg = document.getElementById("msg").value.trim();
    let actividad = "";


switch(dia){
    case "lunes":
        actividad = "Debo atender a un cliente en especifico";
        break;

    case "martes":
        actividad = "Visito una agencia fura de la ciudad";
        break;
    
    case "miércoles":
    case "miercoles":
        actividad = "Debo llevar a mi hija al ballet";
        break;

    case "jueves":
        actividad = "Debo priorizar entregas de desarrollo";
        break;

    case "viernes":
        actividad = "Debo atender problemas de manera remota";
        break;
    case "sábado":
    case "sabado":
        actividad = "Debo hacer lo que mi esposa quiera";
        break;

        default:
            actividad = "No tengo actividades específicas para el dia de hoy";
}

let salida = `<p>${msg}</p><p><strong>Actividad para hoy:</strong> ${actividad}</p>`;
let resultadoDiv = document.getElementById("resultado");
resultadoDiv.innerHTML = salida;
resultadoDiv.style.display = "block";

}