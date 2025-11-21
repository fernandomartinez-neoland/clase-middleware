import {EjempoloModel} from '../model/ejemplo.model.js'
export function leerService(){
    return EjempoloModel.find()
    
}