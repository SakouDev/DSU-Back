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
exports.UserHandler = void 0;
const error_1 = require("../core/error");
class UserHandler {
    constructor(service) {
        this.getUsers = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            try {
                const result = yield this.userService.findAll();
                res.status(200).json(result);
            }
            catch (err) {
                res.status(500).json(err);
            }
        });
        this.getUserById = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            let requestedId = req.params.id;
            try {
                const result = yield this.userService.findById(requestedId);
                if (result === null)
                    throw new error_1.StatusError(404, "L'utilisateur demandé n'existe pas.");
                res.status(200).json(result);
            }
            catch (err) {
                next(err);
            }
        });
        this.createUser = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            const { firstName, lastName, password, mail, admin } = req.body;
            try {
                const result = yield this.userService.create({ firstName, lastName, password, mail, admin });
                return res.status(200).json({ message: "L'utilisateur a bien été créé.", result });
            }
            catch (err) {
                next(err);
            }
        });
        this.updateUser = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            const userId = req.params.id;
            const { firstName, lastName, password, mail, admin } = req.body;
            try {
                const result = yield this.userService.update({ firstName, lastName, password, mail, admin }, userId);
                if (!result.acknowledged)
                    throw new Error('Erreur lors de la modification.');
                if (result.matchedCount == 0)
                    throw new error_1.StatusError(404, "L'utilisateur demandé n'existe pas.");
                if (result.matchedCount != 0 && result.modifiedCount == 0)
                    throw new error_1.StatusError(500, "Erreur lors de la modification.");
                return res.status(200).json({ message: "L'utilisateur a bien été modifié." });
            }
            catch (err) {
                next(err);
            }
        });
        this.deleteUser = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            const id = req.params.id;
            try {
                const result = yield this.userService.delete(id);
                if (!result)
                    throw new error_1.StatusError(500, 'Erreur lors de la suppression.');
                return res.status(200).json({ message: "L'utilisateur a bien été supprimé." });
            }
            catch (err) {
                next(err);
            }
        });
        this.userService = service;
    }
}
exports.UserHandler = UserHandler;
