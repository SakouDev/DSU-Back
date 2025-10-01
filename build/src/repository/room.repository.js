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
exports.RoomRepository = void 0;
const room_1 = require("../database/models/room");
const room_mapper_1 = require("../mapper/room.mapper");
const roomHistory_1 = require("../database/models/roomHistory");
const dayjs_1 = __importDefault(require("dayjs"));
const toObject_1 = __importDefault(require("dayjs/plugin/toObject"));
const relativeTime_1 = __importDefault(require("dayjs/plugin/relativeTime"));
const isBetween_1 = __importDefault(require("dayjs/plugin/isBetween"));
dayjs_1.default.extend(toObject_1.default);
dayjs_1.default.extend(relativeTime_1.default);
dayjs_1.default.extend(isBetween_1.default);
class RoomRepository {
    findAll() {
        return __awaiter(this, void 0, void 0, function* () {
            return room_1.Room.find({}).collation({ locale: "fr" }).sort({ floor: 1, name: 1 }).then((items) => items.map((item) => room_mapper_1.RoomMapper.mapToDto(item)));
        });
    }
    findById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            let chosenRoom = yield room_1.Room.findById(id).then((item) => room_mapper_1.RoomMapper.mapToDto(item));
            if (chosenRoom == null)
                return null;
            let chosenRoomHistories = yield roomHistory_1.RoomHistory.find().where('room').equals(chosenRoom._id);
            //TODO Intégrer au update pour edit des réservations, ça marche
            // chosenRoomHistories.forEach((history) => {
            //     history.informations.forEach(async (day: any) => {
            //         if (day._id.equals('64525581a5635e145e70abe5')) {
            //             let chosenHistory = await RoomHistory.findById(history._id)
            //             if (chosenHistory == null) throw new StatusError(500, 'Erreur serveur.')
            //             let updatedData = chosenHistory.informations
            //             updatedData.splice(1,1)
            //             chosenHistory.informations = updatedData
            //             await chosenHistory.save()
            //         }
            //     })
            // })
            return [chosenRoom, chosenRoomHistories];
        });
    }
    create(data) {
        return __awaiter(this, void 0, void 0, function* () {
            return room_1.Room.create(data);
        });
    }
    update(data, id) {
        return __awaiter(this, void 0, void 0, function* () {
            return room_1.Room.updateOne({ _id: id }, data);
        });
    }
    delete(id) {
        return __awaiter(this, void 0, void 0, function* () {
            return room_1.Room.deleteOne({ _id: id });
        });
    }
}
exports.RoomRepository = RoomRepository;
