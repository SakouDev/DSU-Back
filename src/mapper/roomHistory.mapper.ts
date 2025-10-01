import { capitalizeFirstLetter } from "../core/functions";
import { RoomHistoryDTO } from "../dto/roomHistory.dto";

export class RoomHistoryMapper {
    static mapToDto(RoomHistory: RoomHistoryDTO | null): RoomHistoryDTO {
        if (RoomHistory === null) return null as unknown as RoomHistoryDTO;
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
        }
    }
}