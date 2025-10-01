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
exports.ItemRepository = void 0;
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
dayjs_1.default.extend(toObject_1.default);
dayjs_1.default.extend(relativeTime_1.default);
dayjs_1.default.extend(isBetween_1.default);
class ItemRepository {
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
    findAll() {
        return __awaiter(this, void 0, void 0, function* () {
            //TODO ARCHIVAGE HISTORY
            // const allHistoryData = await HistoryModel.find()
            // const session = await mongoose.startSession()
            // let transactionConclusion;
            // let historyIdArray: any[] = []
            // try {
            //     let transactionResult = await session.withTransaction(async () => {
            //         //TODO Archivage
            //         allHistoryData.forEach(async(history: any) => {
            //             historyIdArray.push(history._id)
            //             const newHistory = new ArchivedHistoryModel({
            //                 requestDate: history.requestDate,
            //                 requestUser: history.requestUser,
            //                 plannedBorrowDate: history.plannedBorrowDate,
            //                 borrowDate: history.borrowDate,
            //                 borrowCondition: history.borrowCondition,
            //                 borrowUser: history.borrowUser,
            //                 plannedReturnDate: history.plannedReturnDate,
            //                 returnDate: history.returnDate,
            //                 returnCondition: history.returnCondition,
            //                 returnUser: history.returnUser,
            //                 type: history.type,
            //                 item: history.item,
            //                 association: history.association
            //             })
            //             console.log(newHistory)
            //             await newHistory.save({ session })
            //         })
            //         console.log(historyIdArray.length, allHistoryData.length)
            //         // const deletedHistories = await HistoryModel.deleteMany({ _id: { $in: historyIdArray } }, { session })
            //         // if (historyIdArray.length != allHistoryData.length) throw new StatusError(500, "Erreur lors de la suppression.")
            //         // deletedItem = await Item.deleteOne({ _id: id }, { session })
            //     })
            //     transactionConclusion = transactionResult
            // } catch (error) {
            //     throw new StatusError(500, 'Abort transaction')
            // }
            // finally {
            //     await session.endSession()
            //     console.log(transactionConclusion)
            // }
            return item_1.Item.find({}).populate([{
                    path: 'history',
                    populate: [{ path: 'association' }, { path: 'requestUser' }, { path: 'borrowUser' }, { path: 'returnUser' }],
                }, { path: 'type' }]).collation({ locale: "fr" }).sort({ name: 1 }).then((items) => items.map((item) => item_mapper_1.ItemMapper.mapToDto(item)));
        });
    }
    findById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            let chosenItem = yield item_1.Item.findById(id).populate([{
                    path: 'history',
                    populate: [{ path: 'association' }, { path: 'requestUser' }, { path: 'borrowUser' }, { path: 'returnUser' }],
                }, { path: 'type' }]).then((item) => item_mapper_1.ItemMapper.mapToDto(item));
            if (chosenItem == null)
                return null;
            chosenItem.history = this.sortHistoryByDate(chosenItem.history);
            return chosenItem;
        });
    }
    create(data) {
        return __awaiter(this, void 0, void 0, function* () {
            return item_1.Item.create(data);
        });
    }
    update(data, id) {
        return __awaiter(this, void 0, void 0, function* () {
            return item_1.Item.updateOne({ _id: id }, data);
        });
    }
    delete(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const chosenItem = yield item_1.Item.findById(id);
            if (!chosenItem)
                throw new error_1.StatusError(404, "Le matériel demandé n'existe pas.");
            const session = yield mongoose_1.default.startSession();
            let deletedItem;
            let deletedCount;
            try {
                let transactionResult = yield session.withTransaction(() => __awaiter(this, void 0, void 0, function* () {
                    //TODO Archivage
                    const deletedHistories = yield history_1.HistoryModel.deleteMany({ _id: { $in: chosenItem.history } }, { session });
                    if (!deletedHistories.acknowledged || deletedHistories.deletedCount != chosenItem.history.length)
                        throw new error_1.StatusError(500, "Erreur lors de la suppression.");
                    deletedCount = deletedHistories.deletedCount;
                    deletedItem = yield item_1.Item.deleteOne({ _id: id }, { session });
                }));
            }
            catch (error) {
                throw new error_1.StatusError(500, 'Abort transaction');
            }
            finally {
                yield session.endSession();
                return deletedItem;
            }
        });
    }
    //TODO DELETE PLUS TARD
    deleteHistory(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const chosenItem = yield item_1.Item.findById(id);
            if (!chosenItem)
                throw new error_1.StatusError(404, "Le matériel demandé n'existe pas.");
            const session = yield mongoose_1.default.startSession();
            let deletedItem;
            let deletedCount;
            try {
                let transactionResult = yield session.withTransaction(() => __awaiter(this, void 0, void 0, function* () {
                    const deletedHistories = yield history_1.HistoryModel.deleteMany({ _id: { $in: chosenItem.history } }, { session });
                    if (!deletedHistories.acknowledged || deletedHistories.deletedCount != chosenItem.history.length)
                        throw new error_1.StatusError(500, "Erreur lors de la suppression.");
                    deletedCount = deletedHistories.deletedCount;
                    chosenItem.history = [];
                    deletedItem = yield chosenItem.save({ session });
                }));
            }
            catch (error) {
                throw new error_1.StatusError(500, 'Abort transaction');
            }
            finally {
                yield session.endSession();
                return deletedItem;
            }
        });
    }
    fake(data) {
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
                            requestUser: data.userId,
                            plannedBorrowDate: data.plannedBorrowDate,
                            borrowDate: data.borrowBool ? data.plannedBorrowDate : null,
                            borrowUser: data.borrowBool ? data.userId : null,
                            borrowCondition: data.borrowBool ? data.itemList[i].condition : null,
                            plannedReturnDate: data.plannedReturnDate,
                            returnDate: data.returnBool ? data.plannedReturnDate : null,
                            returnUser: data.returnBool ? data.userId : null,
                            returnCondition: data.returnBool ? data.itemList[i].condition : null,
                            association: data.associationId,
                            item: item._id,
                            type: item.type
                        });
                        yield newHistory.save({ session });
                        item.history.push(newHistory._id);
                        yield item.save({ session });
                    }
                    // Manual failed promise
                    // const failHistory = new HistoryModel({
                    //     requestDate: 5,
                    // })
                    // await failHistory.save({ session })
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
}
exports.ItemRepository = ItemRepository;
