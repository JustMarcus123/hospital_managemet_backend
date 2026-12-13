import { Types } from "mongoose";
import { User } from "../../models/Users";
import httpError from "../../utils/httpErrors";
import { LoginInput, RegisterInput, userRegisterInput } from "../../validators/AuthValidators";
import bcrypt from "bcryptjs"


interface PublicUSer{
    id: string;
    fullName: string;
    email:string;
    organization: string;
    role:string
}


interface authUser{
    user : PublicUSer
}

function publicUser(u:{_id: Types.ObjectId| string; fullName:string; email:string; organization:string; role:string 
}): PublicUSer{
    return{
        id: String(u._id),
        fullName:u.fullName,
        email: u.email,
        organization:u.organization,
        role: u.role,
    }
}



export async function RegisterService({
    fullName,
    email,
    organization,
    role,
    password
    
}:RegisterInput):Promise<authUser>{

if(await User.exists({email})){
    throw new httpError(409, "Email Already Registered");
}

const passwordHashed = await bcrypt.hash(password, 12)

try {
    
    const user = await User.create({
         fullName,
    email,
    organization,
    role,
    password:passwordHashed
    });

    return {
        user:publicUser(user) ,
    }


} catch (error) {
     if ((error as { code?: number }).code === 11000) {
      throw new httpError(409, "Email already exists");
    }
    throw error;
}


}

export async function LoginService({
    email,
    password}:LoginInput):Promise<authUser>{

        const user = await (User.findOne({email}));

        if(!user){
              throw new httpError(402 ,"Invalid email or password");
        }

        const isPasswordValid = await bcrypt.compare(password,
            user.password
        )

        if(!isPasswordValid){
            throw new httpError(401, "incorrect email or password");
        }
        
        return({
            user: publicUser(user)}
        )

        //can i create jwt authentication here? there is only one way to find out

}

export async function getUserById(userId: string) :Promise<authUser>{

    const data = await User.findById(userId);

    if (!data) {
    throw new httpError(404, "User not found");
  }

    return {user:publicUser(data) }
}




//user management registration done by admin
// export async function userRegisterService(
//    { name,
//     email,
//     phone,
//     role,
//     department,
//     status,
//     password,}:userRegisterInput

// ):Promise<>{

// }