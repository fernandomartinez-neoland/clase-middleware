import db from 'mongoose';
import dotenv from 'dotenv';
dotenv.config()

  db.connect(process.env.DB)
    .then(() => console.log("conectado a la db"))
    .catch(() => console.log("no se conectó"))
export default db;

