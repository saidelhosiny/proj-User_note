import { Router } from "express";
import { addNote, deleteNote, getAllNote, updateNote } from "./note.controller.js";
import { verifyToken } from "../../middleWare/verifyToken.js";


 export const noteRouter  =  Router()

 noteRouter.use(verifyToken) // next

 noteRouter.post("/",addNote)
 noteRouter.get("/",getAllNote)
 noteRouter.put("/:id",updateNote)
 noteRouter.delete("/:id",deleteNote)
 