import express from 'express'
import cookieParser from 'cookie-parser'
import handlebars from 'express-handlebars'
import { initMongoDB } from './db/database.js'
import userRouter from './routers/user.router.js'
import viewRouter from  './routers/view.router.js'
import {_dirname} from './utils.js'
import 'dotenv/config'
import passport from 'passport'     
import './passport/jwt-strategy.js'


const app= express()

app.use(express.json());
app.use (express.urlencoded({extended:true}))
app.use(cookieParser());


app.use(passport.initialize()); 


app.use(express.static(`${_dirname}/public`))

app.engine('handlebars', handlebars.engine())
app.set('views', `${_dirname}/views`)
app.set ('view engine', 'handlebars')

initMongoDB();


app.use('/api',userRouter)
app.use('/',viewRouter) 

app.listen(8080,()=>console.log ("Servidor Ok puerto 8080"))

