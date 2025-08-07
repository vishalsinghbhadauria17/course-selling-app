import { Router } from 'express'
import {userModel} from '../db.js'
export const userRouter=Router();

userRouter.post('/signup',(req,res)=>{
res.json({
    message:"Hi from signup page"
})
})

userRouter.post('/signin',(req,res)=>{
res.json({
    message:"Hi from signin page"
})
})

userRouter.get('/purchases',(req,res)=>{
res.json({
    message:"Hi from purchases page"
})
})
