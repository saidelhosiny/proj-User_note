
import  { Router }  from 'express';
import { signIn, signUp } from './user.controller.js';
import { IsExistEmail } from './../../middleWare/CheckEmail.js';


export const userRouter =  Router()



userRouter.post("/signUp",IsExistEmail,signUp)
userRouter.post("/signIn",signIn)

