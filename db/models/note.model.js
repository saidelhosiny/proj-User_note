import  { model, Schema,  } from "mongoose";


  const schema =   new Schema({
        title:{
            type:String,
           
        },
        description:{

            type:String
        },
        user:{
            type:Schema.Types.ObjectId,
            ref:"user"
        }

      
    
    },{
        timestamps:{
            createdAt:"DatePost",
            updatedAt:false
        },versionKey:false,
        strict:true,
    })
  export const Note =   model("note",schema)