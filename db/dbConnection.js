import mongoose from "mongoose"

 export const db = ()=>{
    mongoose.connect("mongodb://127.0.0.1:27017/proj-userNote").then(()=>{

        console.log("db Connected w kolo tmm");
        
    }).catch((error)=>{

        console.log("fe hena error" , error);
        

    })

}