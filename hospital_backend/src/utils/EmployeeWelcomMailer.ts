import env from '../config/env';
import nodemailer from 'nodemailer'


interface MailTypes{
to: string,
name:string,
tempPassword:string
}


const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: env.smtpUser,
    pass: env.smtpPass,
  },
});




export async function sendEmployeeWelcomeMail({
   to,name,tempPassword
   }:MailTypes){

    const loginLink = `${env.clientUrl}`;


    await transporter.sendMail({
         from: `"Hospital Admin" <${env.smtpUser}>`,
    to:to,
    subject: "Welcome! Your Temporary Login Credentials",
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
        <h2>Welcome, ${name}!</h2>
        <p>Your employee account has been created. Use the temporary credentials below to log in:</p>
        <div style="background: #f4f4f5; padding: 12px 16px; border-radius: 6px; margin: 16px 0;">
          <p style="margin: 4px 0;"><strong>Login Email:</strong> ${to}</p>
          <p style="margin: 4px 0;"><strong>Temporary Password:</strong> <code>${tempPassword}</code></p>
        </div>
        <p><strong>Important:</strong> You will be required to change this password immediately after your first login.</p>
        <a href="${loginLink}" style="display: inline-block; padding: 10px 18px; background: #2563eb; color: #fff; text-decoration: none; border-radius: 5px;">
          Log In Now
        </a>
      </div>
    `,
    })


}