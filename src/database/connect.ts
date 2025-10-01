import mongoose, { ConnectOptions } from 'mongoose'
import * as dotenv from 'dotenv'

dotenv.config()

const uri = `mongodb+srv://${process.env.DB_USERNAME}:${process.env.DB_PASSWORD}@${process.env.CLUSTER_ID}/${process.env.DB_NAME}?${process.env.DB_OPTIONS}`

const options = { useNewUrlParser: true, useUnifiedTopology: true } as ConnectOptions

export async function databaseConnection() {
    mongoose.set('strictQuery', true)
    await mongoose.connect(uri, options);
}