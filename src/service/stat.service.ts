import { IAssociationRepository, IBookingItemRepository, IRepository } from "../core/respository.interface";
import { IStatService } from "../core/service.interface";
import { HistoryType } from "../database/models/history";
import { TypeDTO } from "../dto/type.dto";

export class StatService implements IStatService {

    private bookingItemRepository: IBookingItemRepository;
    private typeRepository: IRepository<TypeDTO>;
    private associationRepository: IAssociationRepository;

    constructor(_bookingItemRepository: IBookingItemRepository, _typeRepository: IRepository<TypeDTO>, _associationRepository: IAssociationRepository) {
        this.bookingItemRepository = _bookingItemRepository;
        this.typeRepository = _typeRepository;
        this.associationRepository = _associationRepository;
    }

    private monthFilterFunction(histories: HistoryType[], monthFilters: number[]): HistoryType[] {

        histories = histories.filter((history: HistoryType) => {
            if (history.borrowDate && monthFilters.includes(new Date(history.borrowDate).getMonth())) return true
            if (history.returnDate && monthFilters.includes(new Date(history.returnDate).getMonth())) return true
        })

        return histories
    }

    private statFormatter(histories: HistoryType[], typeName: string): any {

        if (histories.length == 0) return

        let cancelledNumber = 0
        let borrowedNumber = 0
        let returnedNumber = 0

        histories.forEach((history: HistoryType) => {
            if (history.borrowDate == null && history.returnDate != null) cancelledNumber += 1
            if (history.borrowDate != null) {
                borrowedNumber += 1
                if (history.returnDate != null) returnedNumber += 1
            }
        })

        let formattedStats = {
            name: typeName,
            reservation: histories.length,
            annulation: cancelledNumber,
            emprunt: borrowedNumber,
            rendu: returnedNumber,
            refus: 'A VOIR'
        }

        return formattedStats
    }

    private async getStatsFromHistories(histories: HistoryType[]): Promise<any> {
        const typeList = await this.typeRepository.findAll()

        let typeStatsResult: any = []

        typeList.forEach((type: any) => {
            const typeStatResult = this.statFormatter(histories.filter((history: HistoryType) => history.type.equals(type._id)), type.name)
            if (typeStatResult) typeStatsResult.push(typeStatResult)
        })

        return typeStatsResult

    }

    async typeStats(monthFilters: number[]): Promise<any> {
        let allHistories = await this.bookingItemRepository.stats()

        //Question: Si book en mars emprunt en avril, rendu en mai, compté dans quels mois?
        //Actuellement, ne compte que emprunt et rendu
        if (monthFilters.length != 0) {
            allHistories = this.monthFilterFunction(allHistories, monthFilters)
        }

        return this.getStatsFromHistories(allHistories)
    }

    async associationStats(associationId: string, monthFilters: number[]): Promise<any> {
        let associationHistories = (await this.bookingItemRepository.stats()).filter((history: HistoryType) => history.association.equals(associationId))

        if (monthFilters.length != 0) {
            associationHistories = this.monthFilterFunction(associationHistories, monthFilters)
        }

        return this.getStatsFromHistories(associationHistories)
    }

    //TODO Delete?
    async stats(filters: any): Promise<any> {
        let typeList = await this.typeRepository.findAll()
        let associationList = await this.associationRepository.findAll()
        const allHistories = await this.bookingItemRepository.stats()

        if (filters.typeFilter.length != 0) {
            typeList = typeList.filter(type => filters.typeFilter.includes(type._id!.toString()))
        }

        if (filters.associationFilter.length != 0) {
            associationList = associationList.filter(association => filters.associationFilter.includes(association._id!.toString()))
        }

        let stats: any = {
            type: {},
            association: {},
        }

        typeList.forEach((type: any) => {
            stats.type[type.name] = allHistories.filter((history: HistoryType) => history.type.equals(type._id)).length
        })

        associationList.forEach((association: any) => {
            stats.association[association.name] = allHistories.filter((history: HistoryType) => history.association.equals(association._id)).length
        })

        return stats
    }
}