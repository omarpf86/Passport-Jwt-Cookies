import * as services from '../service/user.service.js'
import jwt from 'jsonwebtoken'
import 'dotenv/config'

//Funcion que va generar el token donde va estar la informacion que nosotros consideremos conveniente

export const generateToken=(user)=>{
   
    const payload={
        userId:user._id 
    }

    return jwt.sign(payload,process.env.SECRET_KEY,{expiresIn:'2m'})

}

