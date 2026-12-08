
import express from 'express'
import helmet from 'helmet'
import cors from 'cors';
import env from './config/env';
import morgan from "morgan"
import cookieParser from "cookie-parser"
import routes from "./routes"

const app = express();

app.use(helmet());

app.use(cors({
    origin: env.clientOrigin,
    credentials:true,
    methods:["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["content-type", "authorization"],
}));

app.use(express.json({limit:"1mb"}));
app.use(cookieParser())

if(env.nodeEnv !=="test"){
    app.use(morgan("dev"))
}

app.use("/api/v1",routes)


export default app;


