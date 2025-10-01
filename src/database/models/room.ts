import mongoose from "mongoose";

const roomSchema = new mongoose.Schema(
    {
        name: {
            type: String
        },
        floor: {
            type: Number
        },
        slots: {
            type: Number
        },

        //TODO data pour les stats
    }
)

export interface RoomType extends mongoose.Document {
    _id: mongoose.Types.ObjectId;
    name: string;
    floor: number;
    slots: number;
}

export const Room = mongoose.model('Room', roomSchema)