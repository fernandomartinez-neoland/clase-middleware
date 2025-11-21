import Router from 'express';
import {leerController} from '../controller/ejemplo.controller.js'

export const router=Router();

router.post('/leer', async (req, res)=>{

    res.send(await leerController())
})

