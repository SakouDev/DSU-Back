import mongoose from "mongoose";

const itemSchema = new mongoose.Schema(
    {
        name: {
            type: String,
        },
        type: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Type"
        },
        repair: {
            type: Boolean,
            required: true,
            default: false
        },
        condition: {
            type: Number,
            required: true
        },
        history: [{
            type: mongoose.Schema.Types.ObjectId,
            ref: "History"
        }],
    },
    {
        timestamps: true
    }
)

export interface ItemType extends mongoose.Document {
    _id: mongoose.Types.ObjectId;
    name: string;
    type: string;
    repair: boolean;
    condition: number;
    history: mongoose.Types.ObjectId[];
}

export const Item = mongoose.model('Item', itemSchema)