
import  jwt  from 'jsonwebtoken';
 export const verifyToken = (req,res,next)=>{

    let {token}   = req.headers
        jwt.verify(token,"userSignIn", async(error,decoded)=>{
    
            if(error) return res.status(409).json({message:"errror",error})

                req.user  = decoded 
                next() 
    
            })
            

}