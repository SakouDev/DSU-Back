"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Item = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const itemSchema = new mongoose_1.default.Schema({
    name: {
        type: String,
    },
    type: {
        type: mongoose_1.default.Schema.Types.ObjectId,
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
            type: mongoose_1.default.Schema.Types.ObjectId,
            ref: "History"
        }],
}, {
    timestamps: true
});
exports.Item = mongoose_1.default.model('Item', itemSchema);
