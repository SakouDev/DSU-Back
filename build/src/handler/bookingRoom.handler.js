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
exports.BookingRoomHandler = void 0;
const error_1 = require("../core/error");
class BookingRoomHandler {
    constructor(service) {
        this.getAgenda = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            let requestedDate = req.body.date;
            try {
                const result = yield this.roomService.getAgenda(requestedDate);
                if (result === null)
                    throw new error_1.StatusError(404, "ERREUR.");
                res.status(200).json(result);
            }
            catch (err) {
                next(err);
            }
        });
        this.book = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            //TODO Book plusieurs salles ? Salle 1 pour Lundi, salle 2 Mardi ?
            const { roomId, associationId, userId, startDate, endDate, informations, title, numberOfPeople, comment } = req.body;
            try {
                const result = yield this.roomService.book({ roomId, associationId, userId, startDate, endDate, informations, title, numberOfPeople, comment });
                if (!result)
                    throw new error_1.StatusError(500, 'Erreur lors de la réservation.');
                return res.status(200).json({ message: "La salle a bien été réservée." });
            }
            catch (err) {
                next(err);
            }
        });
        this.cancel = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            const { itemList, userId, associationId } = req.body;
            try {
                if (Object.keys(itemList).length == 0)
                    throw new error_1.StatusError(400, 'Renseigner au moins une salle.');
                const result = yield this.roomService.cancel({ itemList, userId, associationId });
                if (!result)
                    throw new error_1.StatusError(500, "Erreur lors de l'annulation.");
                return res.status(200).json({ message: "La réservation a bien été annulée." });
            }
            catch (err) {
                next(err);
            }
        });
        this.roomService = service;
    }
}
exports.BookingRoomHandler = BookingRoomHandler;
