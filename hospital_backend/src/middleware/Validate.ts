// note that for validation we gonna use zod 

import {ZodTypeAny} from "zod"
import { RequestHandler } from "express"
import httpError from "../utils/httpErrors"

export default function Validate(schema : ZodTypeAny):RequestHandler{

    return(req, res, next)=>{

        const result = schema.safeParse(req.body);
        if(!result.success){
            const details = result.error.issues.map((i)=>({
                field:i.path.join('.'),
                message:i.message,
            }));
            return next (new httpError(400, "validation failed", details))

        }

        req.body = result.data;
        next();

    }

}