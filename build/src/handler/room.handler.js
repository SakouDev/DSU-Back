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
exports.RoomHandler = void 0;
const error_1 = require("../core/error");
class RoomHandler {
    constructor(service) {
        this.getRooms = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            try {
                const result = yield this.roomService.findAll();
                res.status(200).json(result);
            }
            catch (err) {
                next(err);
            }
        });
        this.getRoomById = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            let requestedId = req.params.id;
            try {
                const result = yield this.roomService.findById(requestedId);
                if (result === null)
                    throw new error_1.StatusError(404, "La salle demandée n'existe pas.");
                res.status(200).json(result);
            }
            catch (err) {
                next(err);
            }
        });
        this.createRoom = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            const { name, floor, slots } = req.body;
            try {
                const result = yield this.roomService.create({ name, floor, slots });
                if (!result)
                    throw new error_1.StatusError(500, 'Erreur lors de la création.');
                return res.status(200).json({ message: "La salle a bien été créée.", result });
            }
            catch (err) {
                next(err);
            }
        });
        this.updateRoom = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            const itemId = req.params.id;
            const { name, floor, slots } = req.body;
            let formatedData = {};
            if (name)
                formatedData.name = name;
            if (floor)
                formatedData.floor = floor;
            if (slots)
                formatedData.slots = slots;
            try {
                const result = yield this.roomService.update(formatedData, itemId);
                if (!result)
                    throw new error_1.StatusError(500, 'Erreur lors de la modification.');
                return res.status(200).json({ message: "La salle a bien été modifiée." });
            }
            catch (err) {
                next(err);
            }
        });
        this.deleteRoom = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            const id = req.params.id;
            try {
                const result = yield this.roomService.delete(id);
                if (!result)
                    throw new error_1.StatusError(500, 'Erreur lors de la suppression.');
                return res.status(200).json({ message: "La salle a bien été supprimée." });
            }
            catch (err) {
                next(err);
            }
        });
        this.roomService = service;
    }
}
exports.RoomHandler = RoomHandler;
