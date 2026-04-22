import { Note } from "../../../db/models/note.model.js"
import jwt from "jsonwebtoken"
const addNote = async(req,res)=>{

    
    req.body.user   = req.user.id
    
                let note =   await Note.insertMany(req.body)
                res.status(200).json({message:"success",note })

 

}
/**
 * 
 * find => [] || []
 * findById => => byId  {} || null
 * findOne => {} || null
 */
const getAllNote = async(req,res)=>{
        let notes =   await Note.find({user:req.user.id})
    
    res.status(200).json({message:"success",notes })

}

/**
 * 
 * findByIdAndUpdate() 
 * findOneAndUpdate()
 * findOneAndReplace()
 * 
 * 
 * 
 * updateOne => 
 * replaceOne()
 * updateMany
 * 
 */


const updateNote = async(req,res)=>{

 let notes =   await Note.findByIdAndUpdate({title:req.body.title},req.body)

 res.status(200).json({message:"success",notes})

}

/**
 * 
 * findByIdAndDelete() 
 * findOneAndDElete()
 * 
 *
 */

const deleteNote = async(req,res)=>{

 let notes =   await Note.deleteMany({title:"saidd"})

 if(!notes){
       return      res.status(409).json({message:"note Not Found"})
   
 }

 res.status(200).json({message:"success",notes})

}



export{
    addNote,
    getAllNote,
    updateNote,
    deleteNote
}