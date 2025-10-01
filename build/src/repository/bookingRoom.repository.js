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
exports.BookingRoomRepository = void 0;
const room_1 = require("../database/models/room");
const room_mapper_1 = require("../mapper/room.mapper");
const roomHistory_1 = require("../database/models/roomHistory");
const error_1 = require("../core/error");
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
class BookingRoomRepository {
    sortRoomHistoryByDate(data) {
        data.sort((a, b) => (0, dayjs_1.default)(a.date).diff((0, dayjs_1.default)(b.date)));
        let startDate = new Date(data[0].date);
        startDate.setHours(3, 0, 0, 0);
        let endDate = new Date(data[data.length - 1].date);
        endDate.setHours(23, 0, 0, 0);
        return [startDate, endDate];
    }
    findRoomHistory(generatedId) {
        return __awaiter(this, void 0, void 0, function* () {
            const chosenRoomHistory = yield roomHistory_1.RoomHistory.findById(generatedId);
            return chosenRoomHistory;
        });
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
            let room = yield room_1.Room.findById(data.roomId);
            if (!room)
                throw new error_1.StatusError(404, "La salle renseignée n'existe pas.");
            return [room, association];
        });
    }
    isRoomBookingConflicting(newPlannedBorrowDate, newPlannedReturnDate, historyArray) {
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
    getAgenda(date) {
        return __awaiter(this, void 0, void 0, function* () {
            const roomList = yield room_1.Room.find({}).collation({ locale: "fr" }).sort({ floor: 1, name: 1 }).then((items) => items.map((item) => room_mapper_1.RoomMapper.mapToDto(item)));
            let endDate = new Date(date);
            // UTC-2 issues
            // endDate.setHours(-24)
            const chosenDateHistories = yield roomHistory_1.RoomHistory.find({
                startDate: { $lte: new Date(date) },
                endDate: { $gte: endDate }
            }).populate([{ path: 'association', }]);
            let agenda = [];
            if (chosenDateHistories.length == 0)
                return agenda;
            roomList.forEach((room) => {
                const roomData = [];
                //TODO Trier par heure croissante?
                chosenDateHistories.forEach((history) => {
                    if (!history.room.equals(room._id))
                        return;
                    history.informations.forEach((info) => {
                        if (!(0, dayjs_1.default)(info.date).isSame((0, dayjs_1.default)(date), 'day'))
                            return;
                        const formattedMinutes = info.date.getMinutes() == 0 ? '00' : info.date.getMinutes();
                        const timeSlotInfo = {
                            hour: `${info.date.getHours()}:${formattedMinutes}`,
                            duration: info.duration,
                            association: history.association ? history.association.name : 'SUPPRIMEE',
                            title: history.title,
                            comment: history.comment,
                            numberOfPeople: history.numberOfPeople,
                            historyId: history._id
                        };
                        roomData.push(timeSlotInfo);
                    });
                });
                if (roomData.length > 0)
                    agenda.push({
                        room: room.name,
                        roomId: room._id,
                        data: roomData,
                    });
            });
            return agenda;
        });
    }
    book(data) {
        return __awaiter(this, void 0, void 0, function* () {
            const [room, association] = yield this.dataCheck(data);
            const session = yield mongoose_1.default.startSession();
            // let douille: any = []
            // data.informations.forEach((dayInfo: any) => {
            //     console.log(dayInfo)
            //     douille.push({roomId: dayInfo.roomId, data: dayInfo.data})
            // })
            // console.log('Douilled ', douille)
            let transactionResult;
            try {
                transactionResult = yield session.withTransaction(() => __awaiter(this, void 0, void 0, function* () {
                    //TODO Check anti conflit de reservation
                    // const validBooking = this.isRoomBookingConflicting()
                    const [startDate, endDate] = this.sortRoomHistoryByDate(data.informations);
                    const newHistory = new roomHistory_1.RoomHistory({
                        requestDate: new Date(),
                        requestUser: data.userId,
                        startDate: startDate,
                        endDate: endDate,
                        informations: data.informations,
                        room: data.roomId,
                        association: data.associationId,
                        title: data.title,
                        numberOfPeople: data.numberOfPeople,
                        comment: data.comment
                    });
                    console.log(newHistory);
                    yield newHistory.save({ session });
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
    update(data) {
        return __awaiter(this, void 0, void 0, function* () {
            const [items, association] = yield this.dataCheck(data);
            //TODO CHECK
            // items.forEach((item: any) => {
            //     if (item.history.length != 0 && item.history[item.history.length - 1].borrowDate != null) throw new StatusError(400, `Le matériel ${item.name} a déjà été emprunté.`)
            // })
            const session = yield mongoose_1.default.startSession();
            let transactionResult;
            try {
                transactionResult = yield session.withTransaction(() => __awaiter(this, void 0, void 0, function* () {
                    // for (const [i, item] of items.entries()) {
                    //     const updatedHistory = await this.historyCancelPointer(item.history as unknown as HistoryType[], association._id)
                    //     if (!updatedHistory) throw new StatusError(500, "Erreur lors de l'annulation")
                    //     updatedHistory.returnDate = new Date()
                    //     updatedHistory.returnUser = data.userId
                    //     await updatedHistory.save()
                    //     //??
                    //     // item.condition = item.condition
                    //     await item.save()
                    // }
                    // const currentlyBookedItems = association.bookings
                    // const cancelledItems = this.itemListToIdArray(data.itemList)
                    // let updatedBookedItems: mongoose.Types.ObjectId[] = []
                    // if (currentlyBookedItems.length != cancelledItems.length) {
                    //     updatedBookedItems = association.bookings.filter((item) => {
                    //         return !cancelledItems.find((element: any) => element == item);
                    //     });
                    // }
                    // association.items = updatedBookedItems
                    // await association.save({ session })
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
    //TODO REWORK FOR ROOMS
    cancel(data) {
        return __awaiter(this, void 0, void 0, function* () {
            const [items, association] = yield this.dataCheck(data);
            //TODO CHECK
            // items.forEach((item: any) => {
            //     if (item.history.length != 0 && item.history[item.history.length - 1].borrowDate != null) throw new StatusError(400, `Le matériel ${item.name} a déjà été emprunté.`)
            // })
            const session = yield mongoose_1.default.startSession();
            let transactionResult;
            try {
                transactionResult = yield session.withTransaction(() => __awaiter(this, void 0, void 0, function* () {
                    // for (const [i, item] of items.entries()) {
                    //     const updatedHistory = await this.historyCancelPointer(item.history as unknown as HistoryType[], association._id)
                    //     if (!updatedHistory) throw new StatusError(500, "Erreur lors de l'annulation")
                    //     updatedHistory.returnDate = new Date()
                    //     updatedHistory.returnUser = data.userId
                    //     await updatedHistory.save()
                    //     //??
                    //     // item.condition = item.condition
                    //     await item.save()
                    // }
                    // const currentlyBookedItems = association.bookings
                    // const cancelledItems = this.itemListToIdArray(data.itemList)
                    // let updatedBookedItems: mongoose.Types.ObjectId[] = []
                    // if (currentlyBookedItems.length != cancelledItems.length) {
                    //     updatedBookedItems = association.bookings.filter((item) => {
                    //         return !cancelledItems.find((element: any) => element == item);
                    //     });
                    // }
                    // association.items = updatedBookedItems
                    // await association.save({ session })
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
exports.BookingRoomRepository = BookingRoomRepository;
