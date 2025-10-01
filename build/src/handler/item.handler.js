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
exports.ItemHandler = void 0;
const error_1 = require("../core/error");
class ItemHandler {
    constructor(service) {
        this.getItems = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            try {
                const result = yield this.itemService.findAll();
                res.status(200).json(result);
            }
            catch (err) {
                next(err);
            }
        });
        this.getItemById = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            let requestedId = req.params.id;
            try {
                const result = yield this.itemService.findById(requestedId);
                if (result === null)
                    throw new error_1.StatusError(404, "Le matériel demandé n'existe pas.");
                res.status(200).json(result);
            }
            catch (err) {
                next(err);
            }
        });
        this.createItem = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            const { type, name, condition } = req.body;
            try {
                const result = yield this.itemService.create({ type, name, condition });
                if (!result)
                    throw new error_1.StatusError(500, 'Erreur lors de la création.');
                return res.status(200).json({ message: "Le matériel a bien été créé.", result });
            }
            catch (err) {
                next(err);
            }
        });
        this.updateItem = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            const itemId = req.params.id;
            const { type, name, condition, repair } = req.body;
            let formatedData = {};
            if (name)
                formatedData.name = name;
            if (type)
                formatedData.type = type;
            if (condition)
                formatedData.condition = condition;
            if (repair != undefined)
                formatedData.repair = repair;
            try {
                const result = yield this.itemService.update(formatedData, itemId);
                if (!result)
                    throw new error_1.StatusError(500, 'Erreur lors de la modification.');
                return res.status(200).json({ message: "Le matériel a bien été modifié." });
            }
            catch (err) {
                next(err);
            }
        });
        this.deleteItem = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            const id = req.params.id;
            try {
                const result = yield this.itemService.delete(id);
                if (!result)
                    throw new error_1.StatusError(500, 'Erreur lors de la suppression.');
                return res.status(200).json({ message: "Le matériel a bien été supprimé." });
            }
            catch (err) {
                next(err);
            }
        });
        this.deleteItemHistory = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            const id = req.params.id;
            try {
                const result = yield this.itemService.deleteHistory(id);
                if (!result)
                    throw new error_1.StatusError(500, 'Erreur lors de la suppression.');
                return res.status(200).json({ message: "L'historique du matériel a bien été WIPED OUT." });
            }
            catch (err) {
                next(err);
            }
        });
        this.fake = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            const { itemList, associationId, userId, plannedBorrowDate, plannedReturnDate, borrowBool, returnBool } = req.body;
            try {
                const result = yield this.itemService.fake({ itemList, associationId, userId, plannedBorrowDate, plannedReturnDate, borrowBool, returnBool });
                if (!result)
                    throw new error_1.StatusError(500, 'Erreur FAKE DATA.');
                return res.status(200).json({ message: "Les matériels ont bien été réservés." });
            }
            catch (err) {
                next(err);
            }
        });
        this.itemService = service;
    }
}
exports.ItemHandler = ItemHandler;
