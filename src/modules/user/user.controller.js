import bcrypt from "bcrypt";
import { User } from "../../../db/models/user.model.js";
import  jwt  from "jsonwebtoken";
import { sendEmail } from "../../emails/checkEmail.js";



const signUp = async (req, res) => {
  const user = await User.insertMany(req.body);
  sendEmail(req.body.email)

  
  user[0].password = undefined;
  res.status(201).json({ message: "user Added ", user });
};
const signIn = async (req, res) => {
  let isExist = await User.findOne({ email: req.body.email }); 

  if (isExist && bcrypt.compareSync(req.body.password, isExist.password)) {

 
    
    
    jwt.sign({id:isExist._id,name:isExist.name,role:isExist.role},"userSignIn",(error,token)=>{

      res.status(200).json({ message: "success ... token"  , token});

    })


  } else {
    res.status(404).json({ message: "incorrect Email or password" });
  }
};

export { signUp, signIn };
