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
exports.StatHandler = void 0;
class StatHandler {
    constructor(service) {
        this.getStats = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            const monthFilters = req.body.monthFilters;
            try {
                const result = yield this.statService.typeStats(monthFilters);
                res.status(200).json(result);
            }
            catch (err) {
                next(err);
            }
        });
        this.getAssociationStats = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            const associationId = req.params.id;
            const monthFilters = req.body.monthFilters;
            try {
                const result = yield this.statService.associationStats(associationId, monthFilters);
                res.status(200).json(result);
            }
            catch (err) {
                next(err);
            }
        });
        this.statService = service;
    }
}
exports.StatHandler = StatHandler;
