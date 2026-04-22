import express from 'express'
import { userRouter } from './src/modules/user/user.routes.js'
import { db } from './db/dbConnection.js'
import { noteRouter } from './src/modules/note/note.route.js'
import { sendEmail } from './src/emails/checkEmail.js'
import { User } from './db/models/user.model.js'
import  jwt  from 'jsonwebtoken';
const app = express()
const port = 3000

db()
app.use(express.json())


app.use("/user",userRouter)
app.use("/note",noteRouter)

app.get("/verify/:token",async(req,res)=>{

    let {token}  =req.params

    jwt.verify(token,"emailUpskilling",async(error,decoded)=>{


        if(error) return res.status(401).json({message:"invalid token" , error})
            
            
               await User.findOneAndUpdate({email:decoded.email},{confirmEmail:true})
            
            res.json({message:"success" , email:decoded.email})
            
    })
    
    
})



app.get('/', (req, res) => res.send('Hello World!'))
app.listen(port, () => console.log(`Example app listening on port ${port}!`))

