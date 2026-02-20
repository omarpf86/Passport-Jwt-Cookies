import passport from "passport"
import{ExtractJwt,Strategy as jwtStrategy} from "passport-jwt"
import * as service from "../service/user.service.js"
import 'dotenv/config'

/*-----------------------------------Por headers---------------------------------*/
/*const strategyConfig={
    jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
    secretOrKey:process.env.SECRET_KEY
}

const verifyToken = async(jwt_payload,done)=>{
    const user=await service.getUserById(jwt_payload.userId)
    if(!user) return done (null,false)
    return done (null,user)
}

passport.use('jwt',new jwtStrategy(strategyConfig,verifyToken))*/

/*------------------------------------Por cookie  ---------------------------------------*/ 
const cookieExtractor=(req)=>{
    return req.cookies.token;
}

const strategyConfigCookies={
 jwtFromRequest: ExtractJwt.fromExtractors([cookieExtractor]),
 secretOrKey:process.env.SECRET_KEY
}

const verifyToken = async(jwt_payload,done)=>{
    const user=await service.getUserById(jwt_payload.userId)
    if(!user) return done (null,false)
    return done (null,user)
}

passport.use('jwtCookies',new jwtStrategy(strategyConfigCookies,verifyToken))
