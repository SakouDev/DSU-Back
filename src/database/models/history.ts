import mongoose from "mongoose";

const historySchema = new mongoose.Schema(
    {
        requestDate: {
            type: Date,
            required: true
        },
        requestUser: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
        },
        plannedBorrowDate: {
            type: Date,
            required: true
        },
        borrowDate: {
            type: Date,
            required: false,
            default: null
        },
        borrowCondition: {
            type: Number,
            required: false,
            default: null
        },
        borrowUser: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: false,
            default: null
        },
        plannedReturnDate: {
            type: Date,
            required: true
        },
        returnDate: {
            type: mongoose.Schema.Types.Mixed,
            required: false,
            default: null
        },
        returnCondition: {
            type: Number,
            required: false,
            default: null
        },
        returnUser: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: false,
            default: null
        },
        item: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Item"
        },
        type: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Type"
        },
        association: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Association"
        }
    }
)

export interface HistoryType extends mongoose.Document {
    requestDate: Date;
    requestUser: mongoose.Types.ObjectId;
    plannedBorrowDate: Date;
    borrowDate?: Date;
    borrowCondition?: number;
    borrowUser?: mongoose.Types.ObjectId;
    plannedReturnDate: Date;
    returnDate?: Date;
    returnCondition?: number;
    returnUser?: mongoose.Types.ObjectId;
    item: mongoose.Types.ObjectId;
    type: mongoose.Types.ObjectId;
    association: mongoose.Types.ObjectId;
}

export const HistoryModel = mongoose.model('History', historySchema)
export const ArchivedHistoryModel = mongoose.model('ArchivedHistory', historySchema)