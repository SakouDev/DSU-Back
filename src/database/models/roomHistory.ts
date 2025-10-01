import mongoose from "mongoose";

const roomHistorySchema = new mongoose.Schema(
    {
        requestDate: {
            type: Date,
            required: true
        },
        requestUser: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
        },
        startDate: {
            type: Date,
            required: true
        },        
        endDate: {
            type: Date,
            required: true
        },
        informations: [{
            date: Date,
            duration: Number
        }],
        room: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Room"
        },
        association: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Association"
        },
        title: {
            type: String,
            required: false,
        },
        numberOfPeople: {
            type: Number,
            required: false,
        },
        comment: {
            type: String,
            required: false
        },
        status: {
            type: Number,
            default: 1,
            required: false
        }
    }
)

export interface RoomHistoryType extends mongoose.Document {
    _id: mongoose.Types.ObjectId;
    requestDate: Date;
    requestUser: mongoose.Types.ObjectId;
    startDate: Date,
    endDate: Date,
    informations: [{
        date: Date,
        duration: Number
    }],
    room: mongoose.Types.ObjectId;
    association: mongoose.Types.ObjectId;
    title: String;
    numberOfPeople: Number;
    comment: String;
    status: Number
}

export const RoomHistory = mongoose.model('RoomHistory', roomHistorySchema)