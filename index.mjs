//Comienzo a escribir el codigo de nuestro proyecto, y ver si esta funcionando espero
//Como pide las cosingas que usen las: Login Cookies y Token de acceso

import './inicial.env.mjs'
import express from 'express'
import cookieParser from 'cookie-parser'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import pool from './conexion.bd.mjs'


const PUERTO = process.env.PUERTO || 5000

const app = express()

//aqui voy a agregar un middleware lo que va hacer es ejecutar antes de entrar a /admin
function comprobarToken(req, res, next) {

    const token = req.signedCookies.token['token']
    jwt.verify(token, process.env.CLAVE_SECRETA, (error, payload) => {
        //Si, el token no es valido
        if (error) return res.redirect('/login')
        //Y si es valido lo dejamos pasar
        next()
    })
}

app.use(express.json())
app.use(express.urlencoded({ extended: true })) //<-- esto es el body del fronts
app.use(cookieParser(process.env.CLAVE_SECRETA))//<-- esto lo guardara en signedCookies - cookies

//Lo siguiente creo que va ser de Login y vere si agrego otra cosa que pida la consigna del pdf
app.post('/registrar', async (req,res)=>{
    const {usuario, contraseña} = req.body
    


} )






app.use('/login',express.static('./fronts/front-login'))

app.listen(PUERTO)