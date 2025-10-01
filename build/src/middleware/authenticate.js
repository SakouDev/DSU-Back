"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authenticateToken = void 0;
const error_1 = require("../core/error");
const jwt = require('jsonwebtoken');
function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (token == null)
        throw new error_1.StatusError(401, 'Connection required.');
    jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err) => {
        if (err)
            throw new error_1.StatusError(401, 'Invalid credentials.');
        next();
    });
}
exports.authenticateToken = authenticateToken;
