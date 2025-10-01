import { IRoomRepository } from "../core/respository.interface";
import { IRoomService } from "../core/service.interface";
import { RoomDTO } from "../dto/room.dto"

export class RoomService implements IRoomService {

    private roomRepository: IRoomRepository;

    constructor(_roomRepository: IRoomRepository) {
        this.roomRepository = _roomRepository;
    }

    async findAll(): Promise<RoomDTO[]> {
        const rooms = await this.roomRepository.findAll()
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
        return rooms
    }

    async findById(id: string): Promise<[RoomDTO, any] | null> {
        return this.roomRepository.findById(id)
    }

    async create(data: RoomDTO): Promise<RoomDTO | undefined> {
        return this.roomRepository.create(data)
    }

    async update(data: RoomDTO, id: string): Promise<string | boolean | undefined> {
        return this.roomRepository.update(data, id)
    }

    async delete(id: string): Promise<boolean> {
        return this.roomRepository.delete(id)
    }
}