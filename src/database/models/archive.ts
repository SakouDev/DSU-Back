import mongoose from "mongoose";

const archiveSchema = new mongoose.Schema(
    {
        borrowCondition: {
            type: String,
            required: true
        },
        borrowUser: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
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
            type: String,
            required: false,
            default: null
        },
        returnUser: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: false,
            default: null
        },
        association: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Association"
        }
    }
)

export interface ArchiveType extends mongoose.Document {
    requestedDate: Date;
    plannedBorrowDate: Date;
    borrowDate?: Date;
    borrowCondition: string;
    borrowUser: mongoose.Types.ObjectId;
    plannedReturnDate: Date;
    returnDate?: Date;
    returnCondition?: string;
    returnUser?: mongoose.Types.ObjectId;
    association: mongoose.Types.ObjectId;
}

export const Archive = mongoose.model('Archive', archiveSchema)