import { Router } from "express";
export const courseRouter=Router();
courseRouter.get('/preview',(req,res)=>{
res.json({
    message:"Hello from preview page"
})
})

courseRouter.post('/purchases', (req,res)=>{
res.json({
    message:"Hello from purchases page"
})
})