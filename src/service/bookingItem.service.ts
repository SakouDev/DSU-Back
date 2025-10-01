import { IBookingItemRepository } from "../core/respository.interface";
import { IBookingItemService } from "../core/service.interface";
import { HistoryType } from "../database/models/history";
import { ItemType } from "../database/models/item";
import { ItemDTO } from "../dto/item.dto";

export class BookingItemService implements IBookingItemService {

    private bookingItemRepository: IBookingItemRepository;

    constructor(bookingItemRepository: IBookingItemRepository) {
        this.bookingItemRepository = bookingItemRepository;
    }

    async cartValidation(itemList: any): Promise<ItemType[]> {
        const itemArray = this.bookingItemRepository.findManyById(itemList)
        return itemArray
    }

    async findAllForTheTable(startDate: Date, endDate: Date): Promise<ItemDTO[]> {
        return this.bookingItemRepository.findAllForTheTable(startDate, endDate)
    }

    async today(): Promise<any> {
        const histories = await this.bookingItemRepository.today()
        let borrows: HistoryType[] = []
        let borrows2: any = []
        let borrowingAssos: string[] = []
        let returns: HistoryType[] = []
        let returns2: any = []
        let returningAssos: string[] = []

        histories.forEach((history: HistoryType) => {
            if (history.returnDate == null && history.plannedBorrowDate.getDate() == new Date().getDate()) {
                if (!borrowingAssos.includes(history.association.toString())) borrowingAssos.push(history.association.toString())
                borrows.push(history)
            }
            if (history.returnDate == null && history.plannedReturnDate.getDate() == new Date().getDate()) {
                if (!returningAssos.includes(history.association.toString())) returningAssos.push(history.association.toString())
                returns.push(history)
            }
        })

        borrowingAssos.forEach((association: string) => {
            borrows2.push({ association, data: borrows.filter((history: HistoryType) => history.association.toString() == association) })
        })

        returningAssos.forEach((association: string) => {
            returns2.push({ association, data: returns.filter((history: HistoryType) => history.association.toString() == association) })
        })


        const sortedHistories = {
            borrow: borrows2,
            return: returns2
        }

        return sortedHistories
    }

    async book(data: any): Promise<ItemType[]> {
        return this.bookingItemRepository.book(data)
    }

    async borrow(data: any): Promise<ItemType[]> {
        return this.bookingItemRepository.borrow(data)
    }

    async cancel(data: any): Promise<ItemType[]> {
        return this.bookingItemRepository.cancel(data)
    }
    
    async targettedHistoryCancel(data: any): Promise<ItemType> {
        return this.bookingItemRepository.targettedHistoryCancel(data)
    }

    async return(data: any): Promise<ItemType[]> {
        return this.bookingItemRepository.return(data)
    }
}