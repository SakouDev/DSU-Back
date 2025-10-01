"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmailService = void 0;
class EmailService {
    constructor(transporter) {
        if (transporter) {
            this.transporter = transporter;
        }
        else {
            const options = {
                // host: "smtp.gmail.com",
                // port: 465,
                host: "in-v3.mailjet.com",
                port: 587,
                auth: {
                    user: process.env.MAILJET_API_KEY,
                    pass: process.env.MAILJET_SECRET_KEY,
                },
                secure: false,
            };
            let nodemailer = require("nodemailer");
            this.transporter = nodemailer.createTransport(options);
        }
    }
    sendMail(to, subject, text) {
        return __awaiter(this, void 0, void 0, function* () {
            const message = {
                from: process.env.VMAIL,
                to,
                subject,
                text,
            };
            const info = yield this.transporter.sendMail(message);
            return info;
        });
    }
}
exports.EmailService = EmailService;
