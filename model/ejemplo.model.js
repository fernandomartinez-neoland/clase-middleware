import db from '../config/db.config.js';


const EjemploSchema = new db.Schema({})
export const EjempoloModel = db.models.Ejemplo 
|| db.model("Ejemplo", EjemploSchema, "Ejemplo");
EjempoloModel.init();


