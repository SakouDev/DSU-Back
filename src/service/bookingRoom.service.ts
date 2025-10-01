import { IBookingRoomRepository } from "../core/respository.interface";
import { IBookingRoomService } from "../core/service.interface";
import { RoomType } from "../database/models/room";

export class BookingRoomService implements IBookingRoomService {

    private bookingRoomRepository: IBookingRoomRepository;

    constructor(_bookingRoomRepository: IBookingRoomRepository) {
        this.bookingRoomRepository = _bookingRoomRepository;
    }

    async getAgenda(date: string): Promise<any> {
        return this.bookingRoomRepository.getAgenda(date)
    }

    async book(data: any): Promise<RoomType[]> {
        return this.bookingRoomRepository.book(data)
    }

    //TODO Update room reservation
    async update(data: any): Promise<RoomType[]> {
        return this.bookingRoomRepository.update(data)
    }

    async cancel(data: any): Promise<RoomType[]> {
        return this.bookingRoomRepository.cancel(data)
    }

}