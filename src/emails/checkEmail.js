

import { createTransport } from "nodemailer";
import { htmlCode } from "./htmlCode.js";
import jwt  from 'jsonwebtoken';



  export const sendEmail =async (email)=>{

    // Create a transporter using SMTP
const transporter = createTransport({
  service:"gmail",
  auth: {
    user:"saidelhosiny111@gmail.com",
    pass:"hxxtdzjakxukywpt",
  },
});

jwt.sign({email},"emailUpskilling",async(error,token)=>{

  const info = await transporter.sendMail({
    from: '"Upsklling " <saidelhosiny111@gmail.com>', // sender address
    to: email, // list of recipients
    subject: "Hello", // subject line
    // plain text body
    html: htmlCode(token), // HTML body
      });



        console.log("Message sent: %s", info.messageId);



})

 


}


