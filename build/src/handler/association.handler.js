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
exports.AssociationHandler = void 0;
const error_1 = require("../core/error");
class AssociationHandler {
    constructor(service) {
        this.getAssociations = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            try {
                const result = yield this.associationService.findAll();
                res.status(200).json(result);
            }
            catch (err) {
                next(err);
            }
        });
        this.getAssociationById = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            let requestedId = req.params.id;
            try {
                const result = yield this.associationService.findById(requestedId);
                if (result === null)
                    throw new error_1.StatusError(404, "L'association demandée n'existe pas.");
                res.status(200).json(result);
            }
            catch (err) {
                next(err);
            }
        });
        this.createAssociation = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            const { name, manager, address, phone, mail } = req.body;
            try {
                const result = yield this.associationService.create({ name, manager, address, phone, mail });
                return res.status(200).json({ message: "L'association a bien été créée.", result });
            }
            catch (err) {
                next(err);
            }
        });
        this.updateAssociation = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            const associationId = req.params.id;
            const { name, manager, address, phone, mail, subscription } = req.body;
            try {
                const result = yield this.associationService.update({ name, manager, address, phone, mail, subscription }, associationId);
                if (!result)
                    throw new error_1.StatusError(500, 'Erreur lors de la modification.');
                return res.status(200).json({ message: "L'association a bien été modifiée." });
            }
            catch (err) {
                next(err);
            }
        });
        this.deleteAssociation = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            const id = req.params.id;
            try {
                const result = yield this.associationService.delete(id);
                if (result)
                    return res.status(200).json({ message: "L'association a bien été supprimée." });
                return res.status(404).send();
            }
            catch (err) {
                next(err);
            }
        });
        this.associationService = service;
    }
}
exports.AssociationHandler = AssociationHandler;
