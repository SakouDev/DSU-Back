"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoomHistory = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const roomHistorySchema = new mongoose_1.default.Schema({
    requestDate: {
        type: Date,
        required: true
    },
    requestUser: {
        type: mongoose_1.default.Schema.Types.ObjectId,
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
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: "Room"
    },
    association: {
        type: mongoose_1.default.Schema.Types.ObjectId,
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
});
exports.RoomHistory = mongoose_1.default.model('RoomHistory', roomHistorySchema);
