"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.apiRouter = void 0;
const express_1 = require("express");
const router_1 = require("./router");
exports.apiRouter = (0, express_1.Router)();
exports.apiRouter.use('/api', router_1.router);
