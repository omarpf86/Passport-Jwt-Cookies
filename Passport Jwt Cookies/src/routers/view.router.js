import { Router } from 'express'

import passport from 'passport'


const router = Router()

router.get('/', (req, res) => {
    res.render("jwt")
})



router.get('/profile-github',passport.authenticate('jwtCookies', { session: false } ), (req, res) => {
    console.log("req.user",req.user)
    const user= req.user.toObject() 
    res.render("profile-git", {user})
})



export default router 