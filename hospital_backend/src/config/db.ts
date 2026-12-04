import mongoose from 'mongoose'
import env from './env'

export async function DbConnection():Promise<typeof mongoose >{

    mongoose.set('strictQuery',true );
    return mongoose.connect(env.mongoUri);

}