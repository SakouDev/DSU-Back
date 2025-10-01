"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoomHistoryMapper = void 0;
class RoomHistoryMapper {
    static mapToDto(RoomHistory) {
        if (RoomHistory === null)
            return null;
        return {
            _id: RoomHistory._id,
            requestDate: RoomHistory.requestDate,
            requestUser: RoomHistory.requestUser,
            startDate: RoomHistory.startDate,
            endDate: RoomHistory.endDate,
            informations: RoomHistory.informations,
            association: RoomHistory.association,
            room: RoomHistory.room,
            title: RoomHistory.title,
            numberOfPeople: RoomHistory.numberOfPeople,
            comment: RoomHistory.comment,
            status: RoomHistory.status
        };
    }
}
exports.RoomHistoryMapper = RoomHistoryMapper;
