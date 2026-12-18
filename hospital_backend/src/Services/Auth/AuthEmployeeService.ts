import { EmployeeInputType } from "../../validators/AuthValidators";
import { User } from "../../models/Users";
import httpError from "../../utils/httpErrors";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import { Types } from "mongoose";
import { sendEmployeeWelcomeMail } from "../../utils/EmployeeWelcomMailer";

interface publicUser {
  id: string;
  fullName: string;
  gender?: string|null;
  dateOfBirth?:  string|null;
  email: string;
  phone: string;
  address?:  string|null;
  city?:  string|null;
  department: string;
  designation?:  string|null;
  employmentType?:  string|null;
  joiningDate?: string|null;
  reportingManager?:  string|null;
  salary?:  string|null;
  workShift?:  string|null;
  emergencyName?: string|null;
  emergencyRelation?:  string|null;
  emergencyPhone?:  string|null;
  mustChangePassword?:boolean|null
}

interface AuthEmployeeUser {
  user: publicUser;
}

function PublicUser(user: {
  _id: Types.ObjectId | string;
  fullName: string;
  gender?: string| null;
  dateOfBirth?:  string|null;
  email: string;
  phone: string;
  address?:  string|null;
  city?:  string|null;
  department: string;
  designation?:  string|null;
  employmentType?:  string|null;
  joiningDate?: string|null;
  reportingManager?:  string|null;
  salary?:  string|null;
  workShift?:  string|null;
  emergencyName?: string|null;
  emergencyRelation?:  string|null;
  emergencyPhone?:  string|null;
  mustChangePassword?:boolean|null
}): publicUser {
  return {
    id: String(user._id),
    fullName: user.fullName,
    gender: user.gender?? "",
    dateOfBirth: user.dateOfBirth?? "",
    email: user.email,
    phone: user.phone,
    address: user.address?? "",
    city: user.city?? "",
    department: user.department?? "",
    designation: user.designation?? "",
    employmentType: user.employmentType?? "",
    joiningDate: user.joiningDate?? "",
    reportingManager: user.reportingManager?? "",
    salary: user.salary?? "",
    workShift: user.workShift?? "",
    emergencyName: user.emergencyName?? "",
    emergencyRelation: user.emergencyRelation?? "",
    emergencyPhone: user.emergencyPhone?? "",
    mustChangePassword:Boolean(user.mustChangePassword)
  };
}

function generateTempPassword(length = 12): string {
  return crypto.randomBytes(length).toString("base64url").slice(0, length);
}

export async function EmployeeRegisterService({
  fullName,
  gender,
  dateOfBirth,
  email,
  phone,
  address,
  city,
  department,
  designation,
  employmentType,
  joiningDate,
  reportingManager,
  salary,
  workShift,
  emergencyName,
  emergencyRelation,
  emergencyPhone,
}: EmployeeInputType): Promise<AuthEmployeeUser> {
  if (await User.exists({ email })) {
    throw new httpError(409, "Email Already Registered");
  }

  const tempPassword = generateTempPassword();
  const hashedPassword = await bcrypt.hash(tempPassword, 12);

  try {
    const result = await User.create({
      fullName,
      gender,
      dateOfBirth,
      email,
      phone,
      address,
      city,
      department,
      designation,
      employmentType,
      joiningDate,
      reportingManager,
      salary,
      workShift,
      emergencyName,
      emergencyRelation,
      emergencyPhone,
      password: hashedPassword,
      mustChangePassword: true,
    });

    try {

      await sendEmployeeWelcomeMail({
        to:result.email,
        name:result.fullName,
        tempPassword:tempPassword
      })
      
    } catch (error) {
       console.error("NODEMAILER ERROR:", error);
       await User.findByIdAndDelete(result.id);
    throw new Error("Employee created, but failed to send welcome email. Please try again.");
    }

    return { user: PublicUser(result) };
  } catch (error) {
    if ((error as { code?: number }).code === 11000) {
      throw new httpError(409, "Email already exists");
    }
    throw error;
  }
}
