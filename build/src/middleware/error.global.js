"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const winston_logger_1 = require("../../winston.logger");
function unexpectedErrorMiddleware(error, req, res, next) {
    winston_logger_1.logger.error(`Error ${error.code || 500} ${error}`);
    res.status(error.code || 500).send({
        message: error.message,
    });
}
exports.default = unexpectedErrorMiddleware;
