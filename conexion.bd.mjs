//aca se encargara de la conexion a la base de dato llamado admnin.sql, y se exportara para ser usado en el index.mjs
import {pool} from 'pg'

const pool = new Pool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.BD_BD,
    port: process.env.BD_PORT,
})

export default pool