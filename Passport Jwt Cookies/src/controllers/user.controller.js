import { generateToken } from "../middkewares/jwt.js"
import * as service from "../service/user.service.js"


export const getUser = async (req, res) => {
    try {
    const {email}= req.body         
        const user = await service.getUser(email)
        if (user) return user
        else res.json({ msg: 'Usuario no encontrado' })
    }
    catch (error) {
        throw new Error(error.message)                                                 
    }
}



export const register = async (req, res) => {
    try {
        const user= await getUser()
        if(user) res.status(401).json({ msg: 'user exist' })
        const newUser= await service.register(req.body)
        if(newUser) res.redirect('/login')     
    }
    catch (error){ throw new Error (error.message)}
}

//Envio el token por headers
export const loginJwt =async (req,res,next) =>{
    try{
    const {email}=req.body  
    const user=await service.getUser(email)
     console.log ("en user.controller.js-loginJwt",email )
     console.log ("en user.controller.js-loginJwt",user)
    if(!user)return res.json({msg:'Invalid Credentials'})
    const token=generateToken(user) 
    console.log ("en user.controller.js-loginJwt",token )
     if(!token) return res.status(401).json({msg:"Correo o contraseña incorrecta"})
   // res.header ('Authorization',token) 
     res.cookie ('token',token)
    return res.json({msg:"LOGIN Ok",token })  
     
    }
    catch(error){
        next(error)
    }
    
}


const visitCounter = {}; 

export const visit = async (req, res) => {
  try {
    const email = req.user.email;

    if (!visitCounter[email]) {
      visitCounter[email] = 1;
    } else {
      visitCounter[email]++;
    }

    res.json({
      msg: `${email} ha visitado el sitio ${visitCounter[email]} veces`
    });

  } catch (error) {
    throw new Error(error.message);
  }
};

export const logout = async (req, res) => {
  try {
    res.clearCookie('token', {
      httpOnly: true,
      secure: false, 
      sameSite: 'lax' 
    });
    res.clearCookie('connect.sid');
    return res.redirect('/?message=Sesión cerrada correctamente');
  
  } catch (error) {
    console.error('Error en logout:', error);
    res.status(500).json({ msg: 'Error al cerrar sesión' });
  }
};













