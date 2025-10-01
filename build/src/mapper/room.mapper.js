"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoomMapper = void 0;
class RoomMapper {
    static mapToDto(room) {
        if (room === null)
            return null;
        return {
            _id: room._id,
            name: room.name,
            floor: room.floor,
            slots: room.slots
        };
    }
}
exports.RoomMapper = RoomMapper;
