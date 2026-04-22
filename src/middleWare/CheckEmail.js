import { User } from "../../db/models/user.model.js";
import  bcrypt  from 'bcrypt';


export const IsExistEmail  =async(req,res,next)=>{

     let isExist = await User.findOne({ email: req.body.email });
      if (isExist) return res.status(409).json({ message: "Email is Exist" });
    
    req.body.password  =   bcrypt.hashSync(req.body.password,8)

    next()


    
    

}