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
exports.StatService = void 0;
class StatService {
    constructor(_bookingItemRepository, _typeRepository, _associationRepository) {
        this.bookingItemRepository = _bookingItemRepository;
        this.typeRepository = _typeRepository;
        this.associationRepository = _associationRepository;
    }
    monthFilterFunction(histories, monthFilters) {
        histories = histories.filter((history) => {
            if (history.borrowDate && monthFilters.includes(new Date(history.borrowDate).getMonth()))
                return true;
            if (history.returnDate && monthFilters.includes(new Date(history.returnDate).getMonth()))
                return true;
        });
        return histories;
    }
    statFormatter(histories, typeName) {
        if (histories.length == 0)
            return;
        let cancelledNumber = 0;
        let borrowedNumber = 0;
        let returnedNumber = 0;
        histories.forEach((history) => {
            if (history.borrowDate == null && history.returnDate != null)
                cancelledNumber += 1;
            if (history.borrowDate != null) {
                borrowedNumber += 1;
                if (history.returnDate != null)
                    returnedNumber += 1;
            }
        });
        let formattedStats = {
            name: typeName,
            reservation: histories.length,
            annulation: cancelledNumber,
            emprunt: borrowedNumber,
            rendu: returnedNumber,
            refus: 'A VOIR'
        };
        return formattedStats;
    }
    getStatsFromHistories(histories) {
        return __awaiter(this, void 0, void 0, function* () {
            const typeList = yield this.typeRepository.findAll();
            let typeStatsResult = [];
            typeList.forEach((type) => {
                const typeStatResult = this.statFormatter(histories.filter((history) => history.type.equals(type._id)), type.name);
                if (typeStatResult)
                    typeStatsResult.push(typeStatResult);
            });
            return typeStatsResult;
        });
    }
    typeStats(monthFilters) {
        return __awaiter(this, void 0, void 0, function* () {
            let allHistories = yield this.bookingItemRepository.stats();
            //Question: Si book en mars emprunt en avril, rendu en mai, compté dans quels mois?
            //Actuellement, ne compte que emprunt et rendu
            if (monthFilters.length != 0) {
                allHistories = this.monthFilterFunction(allHistories, monthFilters);
            }
            return this.getStatsFromHistories(allHistories);
        });
    }
    associationStats(associationId, monthFilters) {
        return __awaiter(this, void 0, void 0, function* () {
            let associationHistories = (yield this.bookingItemRepository.stats()).filter((history) => history.association.equals(associationId));
            if (monthFilters.length != 0) {
                associationHistories = this.monthFilterFunction(associationHistories, monthFilters);
            }
            return this.getStatsFromHistories(associationHistories);
        });
    }
    //TODO Delete?
    stats(filters) {
        return __awaiter(this, void 0, void 0, function* () {
            let typeList = yield this.typeRepository.findAll();
            let associationList = yield this.associationRepository.findAll();
            const allHistories = yield this.bookingItemRepository.stats();
            if (filters.typeFilter.length != 0) {
                typeList = typeList.filter(type => filters.typeFilter.includes(type._id.toString()));
            }
            if (filters.associationFilter.length != 0) {
                associationList = associationList.filter(association => filters.associationFilter.includes(association._id.toString()));
            }
            let stats = {
                type: {},
                association: {},
            };
            typeList.forEach((type) => {
                stats.type[type.name] = allHistories.filter((history) => history.type.equals(type._id)).length;
            });
            associationList.forEach((association) => {
                stats.association[association.name] = allHistories.filter((history) => history.association.equals(association._id)).length;
            });
            return stats;
        });
    }
}
exports.StatService = StatService;
