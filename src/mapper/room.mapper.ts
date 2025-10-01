import { capitalizeFirstLetter } from "../core/functions";
import { RoomDTO } from "../dto/room.dto"; 

export class RoomMapper {
    static mapToDto(room: RoomDTO | null): RoomDTO {
        if (room === null) return null as unknown as RoomDTO;
        return {
            _id : room._id,
            name: room.name, 
            floor: room.floor,
            slots: room.slots
        }
    }
}