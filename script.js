let atletas = [];
let criterios = new Map();

criterios.set("nombre",1);
criterios.set("categoria",1);
criterios.set("edad",1);
criterios.set("especialidad",1);
criterios.set("dorsal",1);
criterios.set("mejorMarca",1);

inicializar_datos();
imprimir_tabla(atletas);
