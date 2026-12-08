
import { Request, Response } from "express"
import * as AuthService from "../Services/AuthService"

export async function register(req: Request, res:Response){

    res.status(201).json(await AuthService.RegisterService(req.body));

}