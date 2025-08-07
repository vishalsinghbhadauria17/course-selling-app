import dotenv from 'dotenv';
dotenv.config()
import express from 'express'
import { userRouter } from './routes/user.js';
import { courseRouter } from './routes/course.js';
import { adminRouter } from './routes/admin.js';
import mongoose from 'mongoose';
const app=express()
app.use('/api/v1/user',userRouter);
app.use('/api/v1/course',courseRouter); 
app.use('/api/v1/admin',adminRouter)

async function main() {
    await mongoose.connect(process.env.MONGO_URI).then(()=>{console.log("connected!");});
    app.listen(process.env.PORT,()=>{console.log("Server Started!");
    })
}
main();