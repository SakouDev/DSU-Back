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
exports.AuthHandler = void 0;
const error_1 = require("../core/error");
class AuthHandler {
    constructor(service) {
        this.login = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            const { mail, password } = req.body;
            try {
                if (!mail || !password)
                    throw new error_1.StatusError(400, 'Veuillez renseigner tous les champs demandés.');
                const result = yield this.authService.login(mail, password);
                return res.status(200).json({ data: result });
            }
            catch (err) {
                next(err);
            }
        });
        this.forgottenPassword = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            const { mail } = req.body;
            try {
                if (!mail)
                    throw new error_1.StatusError(400, 'Veuillez renseigner une adresse mail.');
                const result = yield this.authService.forgottenPassword(mail);
                //TODO response
                if (!result)
                    return res.status(401).json('ERREUR');
                return res.status(200).json({ message: "Code de vérification envoyé à l'adresse mail renseignée." });
            }
            catch (err) {
                next(err);
            }
        });
        this.resetPassword = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            const { mail, token, newPassword, passwordConfirmation } = req.body;
            try {
                if (!mail || !token || !newPassword || !passwordConfirmation)
                    throw new error_1.StatusError(400, 'Veuillez renseigner tous les champs demandés.');
                const result = yield this.authService.resetPassword(mail, token, newPassword, passwordConfirmation);
                //TODO response
                if (!result)
                    return res.status(401).json('ERREUR');
                return res.status(200).json({ message: 'Le mot de passe a bien été modifié.' });
            }
            catch (err) {
                next(err);
            }
        });
        this.authService = service;
    }
}
exports.AuthHandler = AuthHandler;
