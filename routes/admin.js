import { Router } from "express";
import {adminModel} from '../db.js'
export const adminRouter=Router();

    adminRouter.post('/signup',(req,res)=>{
    res.json({
        message:"Hi from signup page"
    })
    })
    
    adminRouter.post('/signin',(req,res)=>{
    res.json({
        message:"Hi from signin page"
    })
    })
    adminRouter.post('/create',(req,res)=>{

    })
    adminRouter.put('/update',(req,res)=>{

    })
    adminRouter.get('/bulk',(req,res)=>{

    })
    