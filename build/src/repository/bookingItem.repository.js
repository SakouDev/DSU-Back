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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookingItemRepository = void 0;
const item_1 = require("./../database/models/item");
const item_mapper_1 = require("../mapper/item.mapper");
const error_1 = require("../core/error");
const history_1 = require("../database/models/history");
const user_1 = require("../database/models/user");
const association_1 = require("../database/models/association");
const mongoose_1 = __importDefault(require("mongoose"));
const dayjs_1 = __importDefault(require("dayjs"));
const toObject_1 = __importDefault(require("dayjs/plugin/toObject"));
const relativeTime_1 = __importDefault(require("dayjs/plugin/relativeTime"));
const isBetween_1 = __importDefault(require("dayjs/plugin/isBetween"));
const history_mapper_1 = require("../mapper/history.mapper");
dayjs_1.default.extend(toObject_1.default);
dayjs_1.default.extend(relativeTime_1.default);
dayjs_1.default.extend(isBetween_1.default);
class BookingItemRepository {
    idArrayToItemArray(ids) {
        return __awaiter(this, void 0, void 0, function* () {
            let idArray = [];
            ids.forEach((item) => idArray.push(item.id));
            if (ids.length != idArray.length)
                throw new error_1.StatusError(500, "Un des matériels renseignés n'existe pas.");
            return item_1.Item.find().where('_id').in(idArray).populate([{ path: 'history', }, { path: 'type', }]);
        });
    }
    itemListToIdArray(itemList) {
        let idArray = [];
        itemList.forEach((item) => idArray.push(item.id));
        return idArray;
    }
    sortHistoryByDate(history) {
        return history.sort((a, b) => (0, dayjs_1.default)(a.plannedBorrowDate).diff((0, dayjs_1.default)(b.plannedBorrowDate)));
    }
    dayjsFormatter(date) {
        return (0, dayjs_1.default)(date).format('DD/MM/YYYY');
    }
    dataCheck(data) {
        return __awaiter(this, void 0, void 0, function* () {
            let user = yield user_1.User.findById(data.userId);
            if (!user)
                throw new error_1.StatusError(404, "L'utilisateur renseigné n'existe pas.");
            let association = yield association_1.Association.findById(data.associationId);
            if (!association)
                throw new error_1.StatusError(404, "L'association renseignée n'existe pas.");
            let items = yield this.idArrayToItemArray(data.itemList);
            return [items, association];
        });
    }
    //TODO Rework pour la table aussi?
    isBookingConflicting(newPlannedBorrowDate, newPlannedReturnDate, historyArray) {
        let bookingStart = (0, dayjs_1.default)(newPlannedBorrowDate).hour(7);
        let bookingEnd = (0, dayjs_1.default)(newPlannedReturnDate).hour(6);
        //TODO Booking avec les heures A VOIR ?
        let conflictDetected = historyArray.find(history => {
            if (history.returnDate)
                return false;
            return bookingStart.isBetween((0, dayjs_1.default)(history.plannedBorrowDate).hour(8), (0, dayjs_1.default)(history.plannedReturnDate).hour(5), null, '(]')
                || bookingEnd.isBetween((0, dayjs_1.default)(history.plannedBorrowDate).hour(8), (0, dayjs_1.default)(history.plannedReturnDate).hour(5), null, '[)')
                || (0, dayjs_1.default)(history.plannedBorrowDate).hour(6).isBetween(bookingStart, bookingEnd, null, '()');
        });
        return conflictDetected ? [true, this.dayjsFormatter(conflictDetected.plannedBorrowDate), this.dayjsFormatter(conflictDetected.plannedReturnDate)] : [false];
    }
    isItemAvailableAtThatTime(startDate, endDate, historyArray) {
        let startDay = (0, dayjs_1.default)(startDate);
        let endDay = (0, dayjs_1.default)(endDate);
        let conflictDetected = historyArray.find(history => {
            if (history.returnDate)
                return false;
            return startDay.isBetween((0, dayjs_1.default)(history.plannedBorrowDate), (0, dayjs_1.default)(history.plannedReturnDate), 'day', '(]')
                || endDay.isBetween((0, dayjs_1.default)(history.plannedBorrowDate), (0, dayjs_1.default)(history.plannedReturnDate), 'day', '[)')
                || (0, dayjs_1.default)(history.plannedBorrowDate).isBetween(startDay, endDay, 'day', '()');
        });
        return conflictDetected == undefined;
    }
    historyBorrowPointer(chosenItemHistory) {
        return __awaiter(this, void 0, void 0, function* () {
            let chosenHistory = chosenItemHistory.find(history => {
                const borrowDateCompatibility = (0, dayjs_1.default)().isSame((0, dayjs_1.default)(history.plannedBorrowDate), 'day');
                const isBorrowable = history.borrowDate == null;
                const isNotCancelled = history.returnDate == null;
                return borrowDateCompatibility && isBorrowable && isNotCancelled;
            });
            if (chosenHistory == undefined)
                throw new error_1.StatusError(400, 'Erreur dans historyBorrowPointer.');
            return chosenHistory;
        });
    }
    historyReturnPointer(chosenItemHistory) {
        return __awaiter(this, void 0, void 0, function* () {
            //TODO Test OK ???
            let chosenHistory = chosenItemHistory.find(history => {
                const isBorrowed = history.borrowDate != null;
                const isReturnable = history.returnDate == null;
                return isBorrowed && isReturnable;
            });
            if (chosenHistory == undefined)
                throw new error_1.StatusError(400, 'Erreur dans historyReturnPointer.');
            return chosenHistory;
        });
    }
    historyCancelPointer(chosenItemHistory, associationId) {
        return __awaiter(this, void 0, void 0, function* () {
            //TODO Test
            let chosenHistory = chosenItemHistory.find(history => {
                const associationMatch = history.association.equals(associationId);
                const isNotBorrowed = history.borrowDate == null;
                const isNotAlreadyCancelled = history.returnDate == null;
                return associationMatch && isNotBorrowed && isNotAlreadyCancelled;
            });
            if (chosenHistory == undefined)
                throw new error_1.StatusError(400, 'Erreur dans historyCancelPointer.');
            return chosenHistory;
        });
    }
    findManyById(data) {
        return __awaiter(this, void 0, void 0, function* () {
            const idArray = this.itemListToIdArray(data.itemList);
            return item_1.Item.find().where('_id').in(idArray);
        });
    }
    findAllForTheTable(startDate, endDate) {
        return __awaiter(this, void 0, void 0, function* () {
            const items = yield item_1.Item.find({}).populate([{
                    path: 'history',
                    populate: [{ path: 'association' }, { path: 'requestUser' }, { path: 'borrowUser' }, { path: 'returnUser' }],
                }, { path: 'type' }]).collation({ locale: "fr" }).sort({ name: 1 }).then((items) => items.map((item) => item_mapper_1.ItemMapper.mapToDto(item)));
            items.forEach((item) => {
                item.available = this.isItemAvailableAtThatTime(startDate, endDate, item.history);
                delete item["history"];
            });
            return items;
        });
    }
    today() {
        return __awaiter(this, void 0, void 0, function* () {
            const today = (0, dayjs_1.default)(new Date());
            return history_1.HistoryModel.find({
                $or: [{
                        plannedBorrowDate: {
                            $gte: today.startOf('day'),
                            $lte: today.endOf('day')
                        }
                    },
                    {
                        plannedReturnDate: {
                            $gte: today.startOf('day'),
                            $lte: today.endOf('day')
                        }
                    }]
            }).populate([{ path: 'association' }, { path: 'requestUser' }, { path: 'borrowUser' }, { path: 'returnUser' }]).collation({ locale: "fr" }).sort({ name: 1 }).then((history) => history_mapper_1.HistoryMapper.mapToDto(history));
        });
    }
    book(data) {
        return __awaiter(this, void 0, void 0, function* () {
            const [items, association] = yield this.dataCheck(data);
            items.forEach((item) => {
                if (item.history.length == 0)
                    return;
                let potentialBookingConflict = this.isBookingConflicting(data.plannedBorrowDate, data.plannedReturnDate, item.history);
                if (potentialBookingConflict[0])
                    throw new error_1.StatusError(400, `Le matériel ${item.name} n'est pas disponible du ${potentialBookingConflict[1]} au ${potentialBookingConflict[2]}.`);
            });
            const session = yield mongoose_1.default.startSession();
            let transactionResult;
            try {
                transactionResult = yield session.withTransaction(() => __awaiter(this, void 0, void 0, function* () {
                    for (const [i, item] of items.entries()) {
                        const newHistory = new history_1.HistoryModel({
                            requestDate: new Date(),
                            plannedBorrowDate: data.plannedBorrowDate,
                            plannedReturnDate: data.plannedReturnDate,
                            requestUser: data.userId,
                            association: data.associationId,
                            item: item._id,
                            type: item.type
                        });
                        yield newHistory.save({ session });
                        item.history.push(newHistory._id);
                        yield item.save({ session });
                    }
                    const currentlyBookedItems = association.bookings;
                    const newBookedItems = this.itemListToIdArray(data.itemList);
                    const updatedBookedItems = currentlyBookedItems.concat(newBookedItems);
                    association.bookings = updatedBookedItems;
                    yield association.save({ session });
                }));
            }
            catch (error) {
                throw new error_1.StatusError(500, 'Abort transaction');
            }
            finally {
                yield session.endSession();
                return transactionResult;
            }
        });
    }
    borrow(data) {
        return __awaiter(this, void 0, void 0, function* () {
            const [items, association] = yield this.dataCheck(data);
            const session = yield mongoose_1.default.startSession();
            let transactionResult;
            try {
                transactionResult = yield session.withTransaction(() => __awaiter(this, void 0, void 0, function* () {
                    for (const [i, item] of items.entries()) {
                        const updatedHistory = yield this.historyBorrowPointer(item.history);
                        if (!updatedHistory.association.equals(association._id))
                            throw new error_1.StatusError(400, `Le matériel ${item.name} n'a pas été réservé par l'association ${association.name}.`);
                        updatedHistory.borrowDate = new Date();
                        updatedHistory.borrowCondition = data.itemList[i].condition;
                        updatedHistory.borrowUser = data.userId;
                        yield updatedHistory.save({ session });
                        item.condition = data.itemList[i].condition;
                        yield item.save({ session });
                    }
                    const currentlyBookedItems = association.bookings;
                    const currentlyBorrowedItems = association.items;
                    const newBorrowedItems = this.itemListToIdArray(data.itemList);
                    let updatedBookedItems = [];
                    if (currentlyBookedItems.length != newBorrowedItems.length) {
                        updatedBookedItems = association.bookings.filter((item) => {
                            return !newBorrowedItems.find((element) => element == item);
                        });
                    }
                    association.bookings = updatedBookedItems;
                    const updatedBorrowedItems = currentlyBorrowedItems.concat(newBorrowedItems);
                    association.items = updatedBorrowedItems;
                    yield association.save({ session });
                }));
            }
            catch (error) {
                throw new error_1.StatusError(500, 'Abort transaction');
            }
            finally {
                yield session.endSession();
                return transactionResult;
            }
        });
    }
    cancel(data) {
        return __awaiter(this, void 0, void 0, function* () {
            const [items, association] = yield this.dataCheck(data);
            const session = yield mongoose_1.default.startSession();
            let transactionResult;
            try {
                transactionResult = yield session.withTransaction(() => __awaiter(this, void 0, void 0, function* () {
                    for (const [i, item] of items.entries()) {
                        const updatedHistory = yield this.historyCancelPointer(item.history, association._id);
                        if (!updatedHistory)
                            throw new error_1.StatusError(500, "Erreur lors de l'annulation");
                        updatedHistory.returnDate = new Date();
                        updatedHistory.returnUser = data.userId;
                        yield updatedHistory.save();
                        yield item.save();
                    }
                    const currentlyBookedItems = association.bookings;
                    const cancelledItems = this.itemListToIdArray(data.itemList);
                    let updatedBookedItems = [];
                    if (currentlyBookedItems.length != cancelledItems.length) {
                        updatedBookedItems = association.bookings.filter((item) => {
                            return !cancelledItems.find((element) => element == item);
                        });
                    }
                    association.bookings = updatedBookedItems;
                    yield association.save({ session });
                }));
            }
            catch (error) {
                throw new error_1.StatusError(500, 'Abort transaction');
            }
            finally {
                yield session.endSession();
                return transactionResult;
            }
        });
    }
    targettedHistoryCancel(data) {
        return __awaiter(this, void 0, void 0, function* () {
            data.itemList = [];
            const [items, association] = yield this.dataCheck(data);
            const session = yield mongoose_1.default.startSession();
            let transactionResult;
            try {
                transactionResult = yield session.withTransaction(() => __awaiter(this, void 0, void 0, function* () {
                    const updatedHistory = yield history_1.HistoryModel.findById(data.historyId);
                    if (!updatedHistory)
                        throw new error_1.StatusError(500, "Erreur lors de l'annulation");
                    const updatedItem = yield item_1.Item.findById(updatedHistory.item);
                    if (!updatedItem)
                        throw new error_1.StatusError(500, "Erreur lors de l'annulation");
                    updatedHistory.returnDate = new Date();
                    updatedHistory.returnUser = data.userId;
                    yield updatedHistory.save();
                    yield updatedItem.save();
                    const currentlyBookedItems = association.bookings;
                    const cancelledItems = [updatedItem._id];
                    let updatedBookedItems = [];
                    if (currentlyBookedItems.length != cancelledItems.length) {
                        updatedBookedItems = association.bookings.filter((item) => {
                            return !cancelledItems.find((element) => element == item);
                        });
                    }
                    association.bookings = updatedBookedItems;
                    yield association.save({ session });
                }));
            }
            catch (error) {
                throw new error_1.StatusError(500, 'Abort transaction');
            }
            finally {
                yield session.endSession();
                return transactionResult;
            }
        });
    }
    return(data) {
        return __awaiter(this, void 0, void 0, function* () {
            const [items, association] = yield this.dataCheck(data);
            const session = yield mongoose_1.default.startSession();
            let transactionResult;
            try {
                transactionResult = yield session.withTransaction(() => __awaiter(this, void 0, void 0, function* () {
                    for (const [i, item] of items.entries()) {
                        const updatedHistory = yield this.historyReturnPointer(item.history);
                        // Garder check asso?
                        if (!updatedHistory.association.equals(association._id))
                            throw new error_1.StatusError(400, `Le matériel ${item.name} n'a pas été emprunté par l'association ${association.name}.`);
                        updatedHistory.returnDate = new Date();
                        updatedHistory.returnCondition = data.itemList[i].condition;
                        updatedHistory.returnUser = data.userId;
                        yield updatedHistory.save();
                        item.condition = data.itemList[i].condition;
                        yield item.save();
                    }
                    const currentlyBorrowedItems = association.items;
                    const returnedItems = this.itemListToIdArray(data.itemList);
                    let updatedRemainingItems = [];
                    if (currentlyBorrowedItems.length != returnedItems.length) {
                        updatedRemainingItems = association.items.filter((item) => {
                            return !returnedItems.find((element) => element == item);
                        });
                    }
                    association.items = updatedRemainingItems;
                    yield association.save({ session });
                }));
            }
            catch (error) {
                throw new error_1.StatusError(500, 'Abort transaction');
            }
            finally {
                yield session.endSession();
                return transactionResult;
            }
        });
    }
    stats() {
        return __awaiter(this, void 0, void 0, function* () {
            return history_1.HistoryModel.find({});
        });
    }
}
exports.BookingItemRepository = BookingItemRepository;
