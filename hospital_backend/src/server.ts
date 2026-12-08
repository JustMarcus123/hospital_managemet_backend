import mongoose from "mongoose";
import app from "./app";
import { DbConnection } from "./config/db";
import env from "./config/env";


async function start(){

    await DbConnection();

    console.log("mongoDB connected");

    const server = app.listen(env.port,()=>{
        console.log(`API running on http://localhost:${env.port}/api/v1`);
    });

    async function shutDown(){
        server.close(async()=>{
            await mongoose.disconnect();
            process.exit(0);
        });
    }

      process.on("SIGINT", shutDown);
  process.on("SIGTERM", shutDown);

}

start().catch((err)=>{
    console.error("Failed to start", err.message);
    process.exit(1);
})