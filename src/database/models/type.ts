import mongoose from "mongoose";

const typeSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true
        },
    }
)

export interface TypeType extends mongoose.Document {
    name: string;
}

export const Type = mongoose.model('Type', typeSchema)