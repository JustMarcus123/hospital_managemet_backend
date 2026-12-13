import { Types } from "mongoose";
import httpError from "../../utils/httpErrors";
import { userRegisterInput } from "../../validators/AuthValidators";
import bcrypt from "bcryptjs"
import { User } from "../../models/Users";
// import { UserRegister } from "../../models/UserRegister";


interface publicUser{
    id:string;
     fullName:string;
    email:string;
    phone:string;
    role:string;
    department:string;
    status:string;
    // password:string;
   
}


interface userAuthType{
    data:publicUser
} 


function PublicUser(u:{_id:Types.ObjectId| string, fullName: string, email:string,phone:string,role:string,department:string, status:string }): publicUser{
    return{
        id: String(u._id),
        fullName:u.fullName,
        email:u.email,
        phone:u.phone,
        role:u.role,
        department:u.department,
        status:u.status
    }
}



export async function userRegisterService(
   {
     fullName,
    email,
    phone,
    role,
    department,
    status,
    password}:userRegisterInput):Promise<userAuthType>{

    if(await User.exists({email})){
        throw new httpError(409, "Email Already Registered");
    }

    const passwordHashed = await bcrypt.hash(password,12);

    

    try {
        
        const user = await User.create({
      fullName,
    email,
    phone,
    role,
    department,
    status,
    password:passwordHashed
        })

 return({data: PublicUser(user)})

    } catch (error) {
         if ((error as { code?: number }).code === 11000) {
          throw new httpError(409, "Email already exists");
        }
        throw error;
    }




}