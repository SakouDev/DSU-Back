"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv = __importStar(require("dotenv"));
const api_router_1 = require("./src/api/api.router");
const cors_1 = __importDefault(require("cors"));
const express_1 = __importDefault(require("express"));
const helmet_1 = __importDefault(require("helmet"));
const error_global_1 = __importDefault(require("./src/middleware/error.global"));
const gaetan_logger_1 = __importDefault(require("./gaetan.logger"));
var cron = require('node-cron');
dotenv.config();
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use((0, helmet_1.default)());
app.disable('x-powered-by');
app.use(api_router_1.apiRouter);
(0, gaetan_logger_1.default)(app);
app.use(error_global_1.default);
exports.default = app;
// export const cronFunction = () => {
//     const numberOfWeeksBeforeMail = 5
//     cron.schedule('0 0 23 * * *', async () => {
//         const books = (await exportedBookRepository.findAll()).filter(book => {
//             if (!book.date) return false
//             return new Date(book.date.getTime() + 1000 * 60 * 60 * 24 * 7 * numberOfWeeksBeforeMail) <= new Date()
//         })
//         books.forEach((book: BookDTO, i) => {
//             axios.post('http://141.94.247.187:3000/api/v1/send', {
//                 code: book.user_id,
//                 subject: "Livre à rendre",
//                 message: `Cela fait 5 semaines que vous avez emprunté avec le livre ${book.name}. Veuillez le ramener à un spot le plus vite possible.`
//             })
//         })
//     });
// }
