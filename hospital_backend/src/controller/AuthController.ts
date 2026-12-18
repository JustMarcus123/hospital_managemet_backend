
import { Request, Response } from "express"
import * as AuthService from "../Services/Auth/AuthService"
import jwt from "jsonwebtoken"
import env from "../config/env";
import { AuthRequest } from "../middleware/Authenticate";
import * as UserAuthService from "../Services/Auth/AuthUserRegistrationService";
import { EmployeeRegisterService } from "../Services/Auth/AuthEmployeeService";



const COOKIE_NAME = "accessToken";

const cookieOptions ={
  httpOnly: true,
  secure: process.env.NODE_ENV === "production", // was "development"
  sameSite: "lax" as const,
  maxAge: 15 * 60 * 1000,
  path: "/",
}



function CreateAccessToken(UserId: string){
    return jwt.sign({sub: UserId},env.jwtAccessSecret,{expiresIn:"15m"});
}



export async function register(req: Request, res:Response){

    res.status(201).json(await AuthService.RegisterService(req.body));

}


export async function Login(req: Request, res:Response){

 const data = await AuthService.LoginService(req.body)

 const token = CreateAccessToken(data.user.id);
    res.cookie(COOKIE_NAME, token, cookieOptions);

    res.status(200).json({
        user: data.user,
    })

}


export async function me(req: AuthRequest, res:Response){

const userId = req.auth?.userId;

if(!userId){
    res.status(401).json({ message: "Authentication required" });
    return;
}

const result = await AuthService.getUserById(userId)

res.status(200).json(result);

}


//user management registration done by admin
export async function userRegister(req:Request, res:Response){
    res.status(201).json(await UserAuthService.userRegisterService(req.body))
}


//employee creating 
export async function EmployeeRegister(req: Request, res:Response){

    res.status(201).json( await EmployeeRegisterService(req.body)

    )

}
