"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Room = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const roomSchema = new mongoose_1.default.Schema({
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
});
exports.Room = mongoose_1.default.model('Room', roomSchema);
