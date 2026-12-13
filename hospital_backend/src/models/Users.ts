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

    
      phone:{
        type: String,
        required:true,
        trim: true
    },

    organization:{
    type: String ,
    // required: true,
    default:"hospital"
  },

    department:{
    type: String ,
    // required: true,
    default:"admin"
  },

      role:{
        type: String ,
        enum:[
  "Administrator",
  "Doctor",
  "Nurse",
  "Receptionist",
  "Pharmacist",
  "Accountant",
  "HR Manager",
],
        required: true,
        default:"admin"
      },
    password: {
    type: String,
    required: true,
  },

  status:{
        type: String,
        required:true,
        trim: true
    },


})

export type IUser = InferSchemaType<typeof userSchema>;

export const User = model("User", userSchema)