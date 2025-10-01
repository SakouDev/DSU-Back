"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Archive = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const archiveSchema = new mongoose_1.default.Schema({
    borrowCondition: {
        type: String,
        required: true
    },
    borrowUser: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: "User"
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
        type: String,
        required: false,
        default: null
    },
    returnUser: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: "User",
        required: false,
        default: null
    },
    association: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: "Association"
    }
});
exports.Archive = mongoose_1.default.model('Archive', archiveSchema);
