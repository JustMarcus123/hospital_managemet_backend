import { Router } from "express";
import rateLimit from "express-rate-limit"
import Validate from "../middleware/Validate";
import * as AuthV  from "../validators/AuthValidators"
import asyncHandler from "../middleware/asyncHandler";
import * as Auth from "../controller/AuthController"
import { Authenticate } from "../middleware/Authenticate";

const router = Router();


const AuthLimiter = rateLimit({
    windowMs: 15*60*1000,
    limit: 50,
    standardHeaders: true,
    legacyHeaders:false
});



router.get("/health",(_req, res)=>{
    res.json({status:"ok"})
})


router.post("/auth/register",AuthLimiter,
    Validate(AuthV.RegisterSchema),
    asyncHandler(Auth.register)

)

router.post("/auth/login", AuthLimiter,
    Validate(AuthV.LoginSchema),
    asyncHandler(Auth.Login)
)

router.get("/auth/me",
    Authenticate,
    asyncHandler(Auth.me)
)

//user registration by admin only
router.post("/auth/userRegister",
    AuthLimiter,
    //will add required later
    Validate(AuthV.useRegisterSchema),
    asyncHandler(Auth.userRegister)
)

//router for adding employees
router.post("/auth/employeeRegister",
    AuthLimiter,
    Validate(AuthV.EmployeeRegisterSchema),
    asyncHandler(Auth.EmployeeRegister)
    
)


export default router;