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
exports.RoomService = void 0;
class RoomService {
    constructor(_roomRepository) {
        this.roomRepository = _roomRepository;
    }
    findAll() {
        return __awaiter(this, void 0, void 0, function* () {
            const rooms = yield this.roomRepository.findAll();
            //Sort rooms so that Room 15 is after Room 5.
            rooms.sort((a, b) => {
                const nameA = a.name.toLowerCase();
                const nameB = b.name.toLowerCase();
                const numericPartA = parseInt(nameA.split(" ")[1]);
                const numericPartB = parseInt(nameB.split(" ")[1]);
                if (numericPartA < numericPartB) {
                    return -1;
                }
                if (numericPartA > numericPartB) {
                    return 1;
                }
                return 0;
            });
            return rooms;
        });
    }
    findById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            return this.roomRepository.findById(id);
        });
    }
    create(data) {
        return __awaiter(this, void 0, void 0, function* () {
            return this.roomRepository.create(data);
        });
    }
    update(data, id) {
        return __awaiter(this, void 0, void 0, function* () {
            return this.roomRepository.update(data, id);
        });
    }
    delete(id) {
        return __awaiter(this, void 0, void 0, function* () {
            return this.roomRepository.delete(id);
        });
    }
}
exports.RoomService = RoomService;
