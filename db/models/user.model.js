import { model, Schema } from "mongoose";


  const schema =   new Schema({
        name:{
            type:String,
            require:true,
            minLength:3,
            maxLength:30,
        },
        email:{

            type:String
        },
        password:{
            type:String
        },
        age:{
            type:Number,
            min:10,
            max:60
        },
        confirmEmail:{
            type:Boolean , 
            default:false
        },
        role:{
            type:String,
            enum:["admin","user"],
            default:"user",
            
        }
    },{
        timestamps:{
            createdAt:"myDate",
            updatedAt:false
        },versionKey:false,
        strict:true,
    })
  export const User =   model("user",schema)