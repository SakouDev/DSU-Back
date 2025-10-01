"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ArchivedHistoryModel = exports.HistoryModel = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const historySchema = new mongoose_1.default.Schema({
    requestDate: {
        type: Date,
        required: true
    },
    requestUser: {
        type: mongoose_1.default.Schema.Types.ObjectId,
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
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: "User",
        required: false,
        default: null
    },
    plannedReturnDate: {
        type: Date,
        required: true
    },
    returnDate: {
        type: mongoose_1.default.Schema.Types.Mixed,
        required: false,
        default: null
    },
    returnCondition: {
        type: Number,
        required: false,
        default: null
    },
    returnUser: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: "User",
        required: false,
        default: null
    },
    item: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: "Item"
    },
    type: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: "Type"
    },
    association: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: "Association"
    }
});
exports.HistoryModel = mongoose_1.default.model('History', historySchema);
exports.ArchivedHistoryModel = mongoose_1.default.model('ArchivedHistory', historySchema);
