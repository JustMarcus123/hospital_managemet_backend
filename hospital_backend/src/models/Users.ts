import { InferSchemaType, model, Schema } from "mongoose";
import { UserRole } from "../enum/Roles";
import { boolean } from "zod";

const userSchema = new Schema({

    fullName:{
        type: String,
        required:true,
        trim: true
    },

    gender:{
        type: String,
        trim:true
    },

    dateOfBirth:{
        type: String,
        trim:true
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

    address:{
       type: String,
        trim:true
    },

    city:{
       type: String,
        trim:true
    },

    designation:{
        type: String,
        trim:true
    },

    employmentType:{
       type: String,
        trim:true
    },

    joiningDate:{
       type: String,
        trim:true
    },

    reportingManager:{
       type: String,
        trim:true
    },

    salary:{
       type: String,
        trim:true
    },
    workShift:{
       type: String,
        trim:true
    },

    emergencyName:{
       type: String,
        trim:true
    },

    emergencyRelation:{
       type: String,
        trim:true
    },

    emergencyPhone:{
       type: String,
        trim:true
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
        // required: true,
        default:"Receptionist"
      },
    password: {
    type: String,
    // required: true,
  },
   mustChangePassword:{
        type: Boolean,
        default: false
    },

  status:{
        type: String,
        // required:true,
        trim: true
    },


})

export type IUser = InferSchemaType<typeof userSchema>;

export const User = model("User", userSchema)