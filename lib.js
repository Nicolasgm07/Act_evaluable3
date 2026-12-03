function inicializar_datos(){
    atletas = [
        new Atleta("Ruben Muñoz Perez", "Sub-16", 14, "100 metros", 1, 50.5),
        new Atleta("Jesus Bonilla Jimenez", "Sub-18", 17, "400 metros", 2, 60.5),
        new Atleta("Luis Sanchez Sanchez", "Master", 34, "1500 metros", 3, 70.5),
        new Atleta("Ricardo Moreno Sanchez", "Master", 19, "100 metros", 4, 150.3),
        new Atleta("Lucia Nuñez Alcantara", "Master", 22, "400 metros", 5, 200),
    ];
}

function imprimir_tabla(atletas){
    const cuerpo_tabla = document.getElementById("cuerpo-tabla-atletas");
    let contador = 0;
    vaciar_tabla();
    atletas.forEach(atleta => {
        const tr = document.createElement("tr");
        cuerpo_tabla.appendChild(tr);
        contador++;

        Object.values(atleta).forEach((dato) => {
            const td = document.createElement("td");
                td.textContent = dato;
            tr.appendChild(td);
        });
    });
    info_listado(contador);
}

function vaciar_tabla(){
    const cuerpo_tabla = document.getElementById("cuerpo-tabla-atletas");
    cuerpo_tabla.textContent = "";
}

function filtrar_atletas(atletas){
    let cat = window.prompt("Introduce una categoría");
    if (cat) {
        cat = cat.toUpperCase();
        cat = cat.trim();
        let atletasPorCategoria = atletas.filter((atleta) => atleta.categoria.toUpperCase().trim() === cat);
    imprimir_tabla(atletasPorCategoria);
    }
    else {
        window.alert("No se ha encontrado ningun atleta con esa categoría");
    }

}

function mostrar_atletas(atletas){
    imprimir_tabla(atletas);
}

function mostrar_estadisticas(atletas){
    let mayorEdad = 0;
    let menorEdad = Infinity;
    let edadMedia = atletas.map(atleta => atleta.edad).reduce((edad, media)=>edad + media);
    atletas.forEach(atleta => {
        if(mayorEdad < atleta.edad){
            mayorEdad = atleta.edad;
        }
        if(menorEdad > atleta.edad){
            menorEdad = atleta.edad;
        }
    })
    let msgEstadisticas = document.getElementById("msg-estadisticas");
    msgEstadisticas.textContent = "Mayor edad: " + mayorEdad + ", Menor edad: " + menorEdad + ", Edad media: " + edadMedia / atletas.length;
}

function inscribir_atleta(atletas){
    let nombre = window.prompt("Introduce el nombre");
    let categoria = window.prompt("Introduce la categoria");
    let edad = window.prompt("Introduce la edad");
    let especialidad = window.prompt("Introduce la especialidad");
    let dorsal = window.prompt("Introduce el dorsal");
    let mejorMarca = window.prompt("Introduce su marca personal");

    let inscripcion = new Atleta(nombre, categoria, edad, especialidad, dorsal, mejorMarca);
    atletas.push(inscripcion);
    imprimir_tabla(atletas);
}

function dar_de_baja(atletas){
    let baja = window.prompt("Introduce el dorsal");
    let posEliminar = atletas.findIndex(atleta => atleta.dorsal == baja);
    atletas.splice(posEliminar, 1);
    imprimir_tabla(atletas);
}

function ordenar(criterios, atletas){
    switch(criterios){
        case "nombre":
            atletas.sort((a1, a2) => a2.localeCompare(a1));
            console.log("entra");
            break;
        case "categoria":
            atletas.sort((a1, a2) => a1.categoria.localeCompare(a2.categoria));
            break;
        case "edad":
            atletas.sort((a1, a2) => a1.edad - a2.edad);
            break;
        case "especialidad":
            atletas.sort((a1, a2) => a1.especialidad.localeCompare(a2.especialidad));
            break;
        case "dorsal":
            atletas.sort((a1, a2) => a1.dorsal - a2.dorsal);
            break;
        case "mejorMarca":
            atletas.sort((a1, a2) => a1.mejorMarca - a2.mejorMarca);
            break;
        default:
            console.error("Criterio no valido");
            break;
    }

    imprimir_tabla(atletas);
}

function info_listado(contador){
    let msgInfo = document.getElementById("msg-info");
    msgInfo.textContent = "Se muestran " + contador + " de " + atletas.length + " atletas registrados";
}

function mejorar_marca(atletas){
    let mejoraMarca = parseInt(window.prompt("Introduce un porcentaje de mejora"));
    mejoraMarca = mejoraMarca / 100;
    atletas.forEach(atleta =>{
        let result = atleta.mejorMarca * mejoraMarca;
        atleta.mejorMarca = atleta.mejorMarca - result;
    })

    imprimir_tabla(atletas);
}

function atletas_duplicados(atletas){
    atletas = [... new Set(atletas)];
    imprimir_tabla(atletas);
}