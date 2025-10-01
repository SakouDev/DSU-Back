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
exports.BookingRoomService = void 0;
class BookingRoomService {
    constructor(_bookingRoomRepository) {
        this.bookingRoomRepository = _bookingRoomRepository;
    }
    getAgenda(date) {
        return __awaiter(this, void 0, void 0, function* () {
            return this.bookingRoomRepository.getAgenda(date);
        });
    }
    book(data) {
        return __awaiter(this, void 0, void 0, function* () {
            return this.bookingRoomRepository.book(data);
        });
    }
    //TODO Update room reservation
    update(data) {
        return __awaiter(this, void 0, void 0, function* () {
            return this.bookingRoomRepository.update(data);
        });
    }
    cancel(data) {
        return __awaiter(this, void 0, void 0, function* () {
            return this.bookingRoomRepository.cancel(data);
        });
    }
}
exports.BookingRoomService = BookingRoomService;
