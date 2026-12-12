import { InferSchemaType, model, Schema } from "mongoose";
import { UserRole } from "../enum/Roles";

const userSchema = new Schema({
    fullName:{
        type: String,
        required:true,
        trim: true
    },
    email:{
         type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    },
    organization:{
    type: String ,
    // enum:ROLES,
    required: true,
    default:"hospital"
  },
  role:{
    type: String ,
    enum:UserRole,
    required: true,
    default:"admin"
  },
    password: {
    type: String,
    required: true,
  },

})

export type IUser = InferSchemaType<typeof userSchema>;

export const User = model("User", userSchema)