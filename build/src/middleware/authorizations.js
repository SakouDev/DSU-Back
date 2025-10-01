"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authorization = void 0;
const jwt = require('jsonwebtoken');
const jwt_decode_1 = __importDefault(require("jwt-decode"));
function authorization(req, res, next) {
    const id = req.params.id && req.params.id;
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    const decoded = token && (0, jwt_decode_1.default)(token);
    if (decoded.id != id) {
        if (decoded.role != 'admin')
            return res.status(403).json('Vous ne possédez pas les droits.');
    }
    next();
}
exports.authorization = authorization;
