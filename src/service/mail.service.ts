import { SentMessageInfo, Transporter } from 'nodemailer';
import { Options } from 'nodemailer/lib/smtp-transport';

export class EmailService {
    private transporter;
    constructor(transporter: Transporter | null) {
        if (transporter) {
            this.transporter = transporter

        } else {
            const options: Options = {
                // host: "smtp.gmail.com",
                // port: 465,
                host: "in-v3.mailjet.com",
                port: 587,
                auth: {
                    user: process.env.MAILJET_API_KEY!,
                    pass: process.env.MAILJET_SECRET_KEY!,
                },
                secure: false,
            };
            let nodemailer = require("nodemailer");
            this.transporter = nodemailer.createTransport(options);
        }
    }

    async sendMail(to: string, subject: string, text: string): Promise<SentMessageInfo> {
        const message = {
            from: process.env.VMAIL!,
            to,
            subject,
            text,
        };

        const info = await this.transporter.sendMail(message);
        return info;
    }
}