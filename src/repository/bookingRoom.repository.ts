import { IBookingRoomRepository } from "../core/respository.interface"
import { Room, RoomType } from '../database/models/room';
import { RoomDTO } from '../dto/room.dto';
import { RoomMapper } from '../mapper/room.mapper';
import { RoomHistory } from '../database/models/roomHistory';
import { StatusError } from '../core/error';
import { HistoryType } from "../database/models/history"
import { User } from '../database/models/user';
import { Association, AssociationType } from '../database/models/association';
import mongoose from 'mongoose';

import dayjs from "dayjs";
import toObject from 'dayjs/plugin/toObject'
import relativeTime from 'dayjs/plugin/relativeTime'
import isBetween from 'dayjs/plugin/isBetween'

dayjs.extend(toObject)
dayjs.extend(relativeTime)
dayjs.extend(isBetween)

export class BookingRoomRepository implements IBookingRoomRepository {

    private sortRoomHistoryByDate(data: any[]): [Date, Date] {
        data.sort(
            (a: any, b: any) => dayjs(a.date).diff(dayjs(b.date))
        );

        let startDate = new Date(data[0].date)
        startDate.setHours(3, 0, 0, 0)

        let endDate = new Date(data[data.length - 1].date)
        endDate.setHours(23, 0, 0, 0)

        return [startDate, endDate]
    }

    private async findRoomHistory(generatedId: string): Promise<any> {
        const chosenRoomHistory = await RoomHistory.findById(generatedId)
        return chosenRoomHistory;
    }

    private dayjsFormatter(date: Date): string {
        return dayjs(date).format('DD/MM/YYYY')
    }

    private async dataCheck(data: any): Promise<[RoomType, AssociationType]> {
        let user = await User.findById(data.userId)
        if (!user) throw new StatusError(404, "L'utilisateur renseigné n'existe pas.")

        let association = await Association.findById(data.associationId)
        if (!association) throw new StatusError(404, "L'association renseignée n'existe pas.")

        let room = await Room.findById(data.roomId) as unknown as RoomType
        if (!room) throw new StatusError(404, "La salle renseignée n'existe pas.")

        return [room, association]
    }

    private isRoomBookingConflicting(newPlannedBorrowDate: Date, newPlannedReturnDate: Date, historyArray: HistoryType[]): [boolean, string, string] | [boolean] {
        let bookingStart = dayjs(newPlannedBorrowDate).hour(7)
        let bookingEnd = dayjs(newPlannedReturnDate).hour(6)

        //TODO Booking avec les heures A VOIR ?
        let conflictDetected = historyArray.find(history => {

            if (history.returnDate) return false

            return bookingStart.isBetween(dayjs(history.plannedBorrowDate).hour(8), dayjs(history.plannedReturnDate).hour(5), null, '(]')
                || bookingEnd.isBetween(dayjs(history.plannedBorrowDate).hour(8), dayjs(history.plannedReturnDate).hour(5), null, '[)')
                || dayjs(history.plannedBorrowDate).hour(6).isBetween(bookingStart, bookingEnd, null, '()')
        })

        return conflictDetected ? [true, this.dayjsFormatter(conflictDetected.plannedBorrowDate), this.dayjsFormatter(conflictDetected.plannedReturnDate)] : [false]
    }

    private async historyCancelPointer(chosenItemHistory: HistoryType[], associationId: string): Promise<HistoryType> {

        //TODO Test
        let chosenHistory = chosenItemHistory.find(history => {
            const associationMatch = history.association.equals(associationId)
            const isNotBorrowed = history.borrowDate == null
            const isNotAlreadyCancelled = history.returnDate == null

            return associationMatch && isNotBorrowed && isNotAlreadyCancelled
        })

        if (chosenHistory == undefined) throw new StatusError(400, 'Erreur dans historyCancelPointer.')
        return chosenHistory
    }

    async getAgenda(date: string): Promise<any> {
        const roomList = await Room.find({}).collation({ locale: "fr" }).sort({ floor: 1, name: 1 }).then((items: any[]) => items.map((item: any) => RoomMapper.mapToDto(item)))

        let endDate = new Date(date)
        // UTC-2 issues
        // endDate.setHours(-24)
        const chosenDateHistories = await RoomHistory.find(
            {
                startDate: { $lte: new Date(date) },
                endDate: { $gte: endDate }
            }
        ).populate([{ path: 'association', }])

        let agenda: any = []

        if (chosenDateHistories.length == 0) return agenda

        roomList.forEach((room: RoomDTO) => {
            const roomData: any = []

            //TODO Trier par heure croissante?
            chosenDateHistories.forEach((history: any) => {
                if (!history.room.equals(room._id)) return
                history.informations.forEach((info: any) => {
                    if (!dayjs(info.date).isSame(dayjs(date), 'day')) return

                    const formattedMinutes = info.date.getMinutes() == 0 ? '00' : info.date.getMinutes()
                    const timeSlotInfo = {
                        hour: `${info.date.getHours()}:${formattedMinutes}`,
                        duration: info.duration,
                        association: history.association ? history.association.name : 'SUPPRIMEE',
                        title: history.title,
                        comment: history.comment,
                        numberOfPeople: history.numberOfPeople,
                        historyId: history._id
                    }
                    roomData.push(timeSlotInfo)
                })
            })

            if (roomData.length > 0) agenda.push({
                room: room.name,
                roomId: room._id,
                data: roomData,
            })
        })

        return agenda
    }

    async book(data: any): Promise<any> {
        const [room, association] = await this.dataCheck(data)

        const session = await mongoose.startSession()

        // let douille: any = []
        // data.informations.forEach((dayInfo: any) => {
        //     console.log(dayInfo)
        //     douille.push({roomId: dayInfo.roomId, data: dayInfo.data})
        // })
        // console.log('Douilled ', douille)

        let transactionResult

        try {
            transactionResult = await session.withTransaction(async () => {

                //TODO Check anti conflit de reservation
                // const validBooking = this.isRoomBookingConflicting()

                const [startDate, endDate] = this.sortRoomHistoryByDate(data.informations)

                const newHistory = new RoomHistory({
                    requestDate: new Date(),
                    requestUser: data.userId,
                    startDate: startDate,
                    endDate: endDate,
                    informations: data.informations,
                    room: data.roomId,
                    association: data.associationId,
                    title: data.title,
                    numberOfPeople: data.numberOfPeople,
                    comment: data.comment
                })

                console.log(newHistory)

                await newHistory.save({ session })

            })
        } catch (error) {
            throw new StatusError(500, 'Abort transaction')
        }
        finally {
            await session.endSession()
            return transactionResult
        }
    }



    async update(data: any): Promise<any> {
        const [items, association] = await this.dataCheck(data)

        //TODO CHECK
        // items.forEach((item: any) => {
        //     if (item.history.length != 0 && item.history[item.history.length - 1].borrowDate != null) throw new StatusError(400, `Le matériel ${item.name} a déjà été emprunté.`)
        // })

        const session = await mongoose.startSession()

        let transactionResult

        try {

            transactionResult = await session.withTransaction(async () => {

                // for (const [i, item] of items.entries()) {
                //     const updatedHistory = await this.historyCancelPointer(item.history as unknown as HistoryType[], association._id)
                //     if (!updatedHistory) throw new StatusError(500, "Erreur lors de l'annulation")
                //     updatedHistory.returnDate = new Date()
                //     updatedHistory.returnUser = data.userId

                //     await updatedHistory.save()
                //     //??
                //     // item.condition = item.condition
                //     await item.save()
                // }

                // const currentlyBookedItems = association.bookings
                // const cancelledItems = this.itemListToIdArray(data.itemList)

                // let updatedBookedItems: mongoose.Types.ObjectId[] = []

                // if (currentlyBookedItems.length != cancelledItems.length) {
                //     updatedBookedItems = association.bookings.filter((item) => {
                //         return !cancelledItems.find((element: any) => element == item);
                //     });
                // }

                // association.items = updatedBookedItems
                // await association.save({ session })
            })
        } catch (error) {
            throw new StatusError(500, 'Abort transaction')
        }
        finally {
            await session.endSession()
            return transactionResult
        }
    }




    //TODO REWORK FOR ROOMS
    async cancel(data: any): Promise<any> {
        const [items, association] = await this.dataCheck(data)

        //TODO CHECK
        // items.forEach((item: any) => {
        //     if (item.history.length != 0 && item.history[item.history.length - 1].borrowDate != null) throw new StatusError(400, `Le matériel ${item.name} a déjà été emprunté.`)
        // })

        const session = await mongoose.startSession()

        let transactionResult

        try {

            transactionResult = await session.withTransaction(async () => {

                // for (const [i, item] of items.entries()) {
                //     const updatedHistory = await this.historyCancelPointer(item.history as unknown as HistoryType[], association._id)
                //     if (!updatedHistory) throw new StatusError(500, "Erreur lors de l'annulation")
                //     updatedHistory.returnDate = new Date()
                //     updatedHistory.returnUser = data.userId

                //     await updatedHistory.save()
                //     //??
                //     // item.condition = item.condition
                //     await item.save()
                // }

                // const currentlyBookedItems = association.bookings
                // const cancelledItems = this.itemListToIdArray(data.itemList)

                // let updatedBookedItems: mongoose.Types.ObjectId[] = []

                // if (currentlyBookedItems.length != cancelledItems.length) {
                //     updatedBookedItems = association.bookings.filter((item) => {
                //         return !cancelledItems.find((element: any) => element == item);
                //     });
                // }

                // association.items = updatedBookedItems
                // await association.save({ session })
            })
        } catch (error) {
            throw new StatusError(500, 'Abort transaction')
        }
        finally {
            await session.endSession()
            return transactionResult
        }
    }
}