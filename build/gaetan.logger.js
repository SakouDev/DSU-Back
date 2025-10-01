"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const morgan_1 = __importDefault(require("morgan"));
const path_1 = __importDefault(require("path"));
//fonction des log si l'environnement et en prod des fichier se créée sinon les logs apparaisse sur la console
function log(app) {
    if (process.env.PROD == "prod") {
        const rfs = require("rotating-file-stream");
        const accesLogStream = rfs.createStream("log.log", {
            interval: '1d',
            compress: "gzip",
            maxFiles: 10,
            path: path_1.default.join(__dirname, 'log')
        });
        app.use((0, morgan_1.default)('combined', { stream: accesLogStream }));
    }
    else {
        app.use((0, morgan_1.default)('dev', {
            skip: function (req, res) { return res.statusCode < 400; }
        }));
    }
}
exports.default = log;
