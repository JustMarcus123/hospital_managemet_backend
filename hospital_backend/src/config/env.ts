import  "dotenv/config";

function requireEnv(name:string): string{
    const value = process.env[name];
    if(!value){
        throw new Error(`Missing required env var: ${name}`);
    }

    return value;

}

const env ={
    nodeEnv: process.env.NODE_ENV || "development",
    port: Number(process.env.PORT) || 4000,
    clientOrigin: process.env.clientOrigin ||"http://localhost:5173",
    mongoUri: requireEnv("mongoDbUri"),
    jwtAccessSecret: requireEnv("JWT_ACCESS_SECRET"),

    //for mail sending
    smtpHost: process.env.SMTP_HOST || ["smtp", "gmail", "com"].join("."),
smtpPort: Number(process.env.SMTP_PORT) || 587,
smtpUser: process.env.SMTP_USER!,
smtpPass: process.env.SMTP_PASS!,
clientUrl: process.env.CLIENT_URL || "http://localhost:5173",



}

export default env;