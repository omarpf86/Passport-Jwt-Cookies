import { Router } from "express"
const router = Router()

import { register,loginJwt,visit, logout} from '../controllers/user.controller.js'

import passport from "passport"


router.post('/register',register) 

router.post('/login',loginJwt)

router.get('/logout', logout)

router.get('/secret-endpoint',passport.authenticate('jwtCookies',{ session: false }), visit)




export default router


