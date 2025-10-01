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
exports.BookingItemService = void 0;
class BookingItemService {
    constructor(bookingItemRepository) {
        this.bookingItemRepository = bookingItemRepository;
    }
    cartValidation(itemList) {
        return __awaiter(this, void 0, void 0, function* () {
            const itemArray = this.bookingItemRepository.findManyById(itemList);
            return itemArray;
        });
    }
    findAllForTheTable(startDate, endDate) {
        return __awaiter(this, void 0, void 0, function* () {
            return this.bookingItemRepository.findAllForTheTable(startDate, endDate);
        });
    }
    today() {
        return __awaiter(this, void 0, void 0, function* () {
            const histories = yield this.bookingItemRepository.today();
            let borrows = [];
            let borrows2 = [];
            let borrowingAssos = [];
            let returns = [];
            let returns2 = [];
            let returningAssos = [];
            histories.forEach((history) => {
                if (history.returnDate == null && history.plannedBorrowDate.getDate() == new Date().getDate()) {
                    if (!borrowingAssos.includes(history.association.toString()))
                        borrowingAssos.push(history.association.toString());
                    borrows.push(history);
                }
                if (history.returnDate == null && history.plannedReturnDate.getDate() == new Date().getDate()) {
                    if (!returningAssos.includes(history.association.toString()))
                        returningAssos.push(history.association.toString());
                    returns.push(history);
                }
            });
            borrowingAssos.forEach((association) => {
                borrows2.push({ association, data: borrows.filter((history) => history.association.toString() == association) });
            });
            returningAssos.forEach((association) => {
                returns2.push({ association, data: returns.filter((history) => history.association.toString() == association) });
            });
            const sortedHistories = {
                borrow: borrows2,
                return: returns2
            };
            return sortedHistories;
        });
    }
    book(data) {
        return __awaiter(this, void 0, void 0, function* () {
            return this.bookingItemRepository.book(data);
        });
    }
    borrow(data) {
        return __awaiter(this, void 0, void 0, function* () {
            return this.bookingItemRepository.borrow(data);
        });
    }
    cancel(data) {
        return __awaiter(this, void 0, void 0, function* () {
            return this.bookingItemRepository.cancel(data);
        });
    }
    targettedHistoryCancel(data) {
        return __awaiter(this, void 0, void 0, function* () {
            return this.bookingItemRepository.targettedHistoryCancel(data);
        });
    }
    return(data) {
        return __awaiter(this, void 0, void 0, function* () {
            return this.bookingItemRepository.return(data);
        });
    }
}
exports.BookingItemService = BookingItemService;
