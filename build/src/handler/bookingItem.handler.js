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
exports.BookingItemHandler = void 0;
const error_1 = require("../core/error");
class BookingItemHandler {
    constructor(service) {
        this.cartValidation = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            const itemList = req.body;
            try {
                const result = yield this.bookingItemService.cartValidation(itemList);
                if (!result)
                    throw new error_1.StatusError(500, 'Erreur.');
                return res.status(200).json({ message: "OK.", result });
            }
            catch (err) {
                next(err);
            }
        });
        this.getItemsTable = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            const { startDate, endDate } = req.body;
            try {
                const result = yield this.bookingItemService.findAllForTheTable(startDate, endDate);
                res.status(200).json(result);
            }
            catch (err) {
                next(err);
            }
        });
        this.getToday = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            try {
                const result = yield this.bookingItemService.today();
                if (result === null)
                    throw new error_1.StatusError(404, "Erreur today");
                res.status(200).json(result);
            }
            catch (err) {
                next(err);
            }
        });
        this.book = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            const { associationId, userId, plannedBorrowDate, plannedReturnDate, itemList } = req.body;
            try {
                const result = yield this.bookingItemService.book({ itemList, associationId, userId, plannedBorrowDate, plannedReturnDate });
                if (!result)
                    throw new error_1.StatusError(500, 'Erreur lors de la réservation.');
                return res.status(200).json({ message: "Les matériels ont bien été réservés." });
            }
            catch (err) {
                next(err);
            }
        });
        this.borrow = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            const { itemList, userId, associationId } = req.body;
            try {
                if (Object.keys(itemList).length == 0)
                    throw new error_1.StatusError(400, 'Renseigner au moins un matériel.');
                const result = yield this.bookingItemService.borrow({ itemList, userId, associationId });
                //TODO passer message d'erreur proprement
                //Erreurs hors de la transaction sont transmis, mais ceux dans la transaction non
                if (!result)
                    throw new error_1.StatusError(500, "Erreur lors de l'emprunt.");
                return res.status(200).json({ message: "Les matériels ont bien été empruntés." });
            }
            catch (err) {
                next(err);
            }
        });
        this.cancel = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            const { itemList, userId, associationId } = req.body;
            try {
                if (Object.keys(itemList).length == 0)
                    throw new error_1.StatusError(400, 'Renseigner au moins un matériel.');
                const result = yield this.bookingItemService.cancel({ itemList, userId, associationId });
                if (!result)
                    throw new error_1.StatusError(500, "Erreur lors de l'annulation.");
                return res.status(200).json({ message: "La réservation a bien été annulée." });
            }
            catch (err) {
                next(err);
            }
        });
        this.targettedHistoryCancel = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            const { historyId, userId, associationId } = req.body;
            try {
                const result = yield this.bookingItemService.targettedHistoryCancel({ historyId, userId, associationId });
                if (!result)
                    throw new error_1.StatusError(500, "Erreur lors de l'annulation.");
                return res.status(200).json({ message: "La réservation a bien été annulée." });
            }
            catch (err) {
                next(err);
            }
        });
        this.return = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            const { itemList, userId, associationId } = req.body;
            try {
                if (Object.keys(itemList).length == 0)
                    throw new error_1.StatusError(400, 'Renseigner au moins un matériel.');
                const result = yield this.bookingItemService.return({ itemList, userId, associationId });
                if (!result)
                    throw new error_1.StatusError(500, "Erreur lors du retour.");
                return res.status(200).json({ message: "Les matériels ont bien été rendus." });
            }
            catch (err) {
                next(err);
            }
        });
        this.bookingItemService = service;
    }
}
exports.BookingItemHandler = BookingItemHandler;
