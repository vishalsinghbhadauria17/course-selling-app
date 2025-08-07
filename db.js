import mongoose from "mongoose";

const ObjectId= mongoose.Types.ObjectId


const userSchema=new mongoose.Schema({
    email:{
        type:String,
        required:true,
    },
    password:{
        type:String,
        required:true,
        unique:true,
    },
    firstName:{
        type:String,
    },
    lastName:{
        type:String,
    }
})
const adminSchema=new mongoose.Schema({
    email:{
        type:String,
        required:true,
    },
    password:{
        type:String,
        required:true,
        unique:true,
    },
    firstName:{
        type:String,
    },
    lastName:{
        type:String,
    }

});
const courseSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true,
    },
    description:{
        type:String,
        required:true,
    },
    price:Number,
    imageURL:String,
    creatorId:ObjectId,
});
const purchaseSchema=new mongoose.Schema({
    userId:ObjectId,
    courseId:ObjectId
});


export const userModel=mongoose.model('user',userSchema)
export const adminModel=mongoose.model('admin',adminSchema)
export const courseModel=mongoose.model('course',courseSchema)
export const purchaseModel=mongoose.model('purchase',purchaseSchema)