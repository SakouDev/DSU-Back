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
exports.TypeHandler = void 0;
const error_1 = require("../core/error");
class TypeHandler {
    constructor(service) {
        this.getTypes = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            try {
                const result = yield this.typeService.findAll();
                res.status(200).json(result);
            }
            catch (err) {
                next(err);
            }
        });
        this.getTypeById = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            let requestedId = req.params.id;
            try {
                const result = yield this.typeService.findById(requestedId);
                if (result === null)
                    throw new error_1.StatusError(404, "Ce type de matériel n'existe pas.");
                res.status(200).json(result);
            }
            catch (err) {
                next(err);
            }
        });
        this.createType = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            const { name } = req.body;
            try {
                if (!name)
                    throw new error_1.StatusError(500, 'Erreur lors de la création.');
                const result = yield this.typeService.create({ name });
                if (!result)
                    throw new error_1.StatusError(500, 'Erreur lors de la création.');
                return res.status(200).json({ message: "Le type de matériel a bien été créé.", result });
            }
            catch (err) {
                next(err);
            }
        });
        this.updateType = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            const typeId = req.params.id;
            const { name } = req.body;
            try {
                if (!name)
                    throw new error_1.StatusError(500, 'Erreur lors de la modification.');
                const result = yield this.typeService.update({ name }, typeId);
                if (!result)
                    throw new error_1.StatusError(500, 'Erreur lors de la modification.');
                return res.status(200).json({ message: "Le type de matériel a bien été modifié." });
            }
            catch (err) {
                next(err);
            }
        });
        this.deleteType = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            const id = req.params.id;
            try {
                const result = yield this.typeService.delete(id);
                if (!result)
                    throw new error_1.StatusError(500, 'Erreur lors de la suppression.');
                return res.status(200).json({ message: "Le type de matériel a bien été supprimé." });
            }
            catch (err) {
                next(err);
            }
        });
        this.typeService = service;
    }
}
exports.TypeHandler = TypeHandler;
