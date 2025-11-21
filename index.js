import express from 'express';
import dotenv from 'dotenv';
import {router} from './routes/routes.js'
import {auth} from './middleware/auth.middleware.js'
dotenv.config();
const api=express();
const port=process.env.PORT||3001;

api.use(express.json());
api.use(auth);
api.use('/ejemplo',router )


api.get('/',   (req, res)=>{
    res.send("Hola Mundo!")
})

 
api.listen(port, ()=>{
    console.log(`ya esta activa la ruta http://localhost:${port}`)
})