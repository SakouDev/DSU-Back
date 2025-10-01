import { Item, ItemType } from './../database/models/item';
import { IBookingItemRepository } from "../core/respository.interface"
import { ItemDTO } from "../dto/item.dto"
import { ItemMapper } from "../mapper/item.mapper"
import { StatusError } from '../core/error';
import { HistoryModel, HistoryType } from "../database/models/history"
import { User } from '../database/models/user';
import { Association, AssociationType } from '../database/models/association';
import mongoose from 'mongoose';

import dayjs from "dayjs";
import toObject from 'dayjs/plugin/toObject'
import relativeTime from 'dayjs/plugin/relativeTime'
import isBetween from 'dayjs/plugin/isBetween'
import { HistoryMapper } from '../mapper/history.mapper';
dayjs.extend(toObject)
dayjs.extend(relativeTime)
dayjs.extend(isBetween)

export class BookingItemRepository implements IBookingItemRepository {
    private async idArrayToItemArray(ids: any): Promise<ItemType[]> {
        let idArray: string[] = []
        ids.forEach((item: any) => idArray.push(item.id))
        if (ids.length != idArray.length) throw new StatusError(500, "Un des matériels renseignés n'existe pas.")
        return Item.find().where('_id').in(idArray).populate([{ path: 'history', }, { path: 'type', }])
    }

    private itemListToIdArray(itemList: string[]): any[] {
        let idArray: string[] = []
        itemList.forEach((item: any) => idArray.push(item.id))
        return idArray
    }

    private sortHistoryByDate(history: HistoryType[]): HistoryType[] {
        return history.sort(
            (a: HistoryType, b: HistoryType) => dayjs(a.plannedBorrowDate).diff(dayjs(b.plannedBorrowDate))
        );
    }

    private dayjsFormatter(date: Date): string {
        return dayjs(date).format('DD/MM/YYYY')
    }

    private async dataCheck(data: any): Promise<[ItemType[], AssociationType]> {
        let user = await User.findById(data.userId)
        if (!user) throw new StatusError(404, "L'utilisateur renseigné n'existe pas.")

        let association = await Association.findById(data.associationId)
        if (!association) throw new StatusError(404, "L'association renseignée n'existe pas.")

        let items = await this.idArrayToItemArray(data.itemList)

        return [items, association]
    }

    //TODO Rework pour la table aussi?
    private isBookingConflicting(newPlannedBorrowDate: Date, newPlannedReturnDate: Date, historyArray: HistoryType[]): [boolean, string, string] | [boolean] {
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

    private isItemAvailableAtThatTime(startDate: Date, endDate: Date, historyArray: HistoryType[]): boolean {
        let startDay = dayjs(startDate)
        let endDay = dayjs(endDate)

        let conflictDetected = historyArray.find(history => {

            if (history.returnDate) return false

            return startDay.isBetween(dayjs(history.plannedBorrowDate), dayjs(history.plannedReturnDate), 'day', '(]')
                || endDay.isBetween(dayjs(history.plannedBorrowDate), dayjs(history.plannedReturnDate), 'day', '[)')
                || dayjs(history.plannedBorrowDate).isBetween(startDay, endDay, 'day', '()')
        })

        return conflictDetected == undefined
    }

    private async historyBorrowPointer(chosenItemHistory: HistoryType[]): Promise<HistoryType> {

        let chosenHistory = chosenItemHistory.find(history => {
            const borrowDateCompatibility = dayjs().isSame(dayjs(history.plannedBorrowDate), 'day')
            const isBorrowable = history.borrowDate == null
            const isNotCancelled = history.returnDate == null

            return borrowDateCompatibility && isBorrowable && isNotCancelled
        })

        if (chosenHistory == undefined) throw new StatusError(400, 'Erreur dans historyBorrowPointer.')

        return chosenHistory
    }

    private async historyReturnPointer(chosenItemHistory: HistoryType[]): Promise<HistoryType> {

        //TODO Test OK ???
        let chosenHistory = chosenItemHistory.find(history => {
            const isBorrowed = history.borrowDate != null
            const isReturnable = history.returnDate == null

            return isBorrowed && isReturnable
        })

        if (chosenHistory == undefined) throw new StatusError(400, 'Erreur dans historyReturnPointer.')
        return chosenHistory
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

    async findManyById(data: any): Promise<any[]> {
        const idArray = this.itemListToIdArray(data.itemList)
        return Item.find().where('_id').in(idArray)
    }

    async findAllForTheTable(startDate: Date, endDate: Date): Promise<ItemDTO[]> {
        const items = await Item.find({}).populate([{
            path: 'history',
            populate: [{ path: 'association' }, { path: 'requestUser' }, { path: 'borrowUser' }, { path: 'returnUser' }],
        }, { path: 'type' }]).collation({ locale: "fr" }).sort({ name: 1 }).then((items: any[]) => items.map((item: any) => ItemMapper.mapToDto(item)))

        items.forEach((item: any) => {
            item.available = this.isItemAvailableAtThatTime(startDate, endDate, item.history)
            delete item["history"];
        })

        return items
    }

    async today(): Promise<any> {
        const today = dayjs(new Date())
        return HistoryModel.find({
            $or: [{
                plannedBorrowDate: {
                    $gte: today.startOf('day'),
                    $lte: today.endOf('day')
                }
            },
            {
                plannedReturnDate: {
                    $gte: today.startOf('day'),
                    $lte: today.endOf('day')
                }
            }]
        }).populate([{ path: 'association' }, { path: 'requestUser' }, { path: 'borrowUser' }, { path: 'returnUser' }]).collation({ locale: "fr" }).sort({ name: 1 }).then((history: any) => HistoryMapper.mapToDto(history))
    }

    async book(data: any): Promise<any> {
        const [items, association] = await this.dataCheck(data)

        items.forEach((item: any) => {
            if (item.history.length == 0) return
            let potentialBookingConflict = this.isBookingConflicting(data.plannedBorrowDate, data.plannedReturnDate, item.history)

            if (potentialBookingConflict[0]) throw new StatusError(400, `Le matériel ${item.name} n'est pas disponible du ${potentialBookingConflict[1]} au ${potentialBookingConflict[2]}.`)
        })

        const session = await mongoose.startSession()

        let transactionResult

        try {

            transactionResult = await session.withTransaction(async () => {

                for (const [i, item] of items.entries()) {
                    const newHistory = new HistoryModel({
                        requestDate: new Date(),
                        plannedBorrowDate: data.plannedBorrowDate,
                        plannedReturnDate: data.plannedReturnDate,
                        requestUser: data.userId,
                        association: data.associationId,
                        item: item._id,
                        type: item.type
                    })

                    await newHistory.save({ session })

                    item.history!.push(newHistory._id)
                    await item.save({ session })
                }

                const currentlyBookedItems: mongoose.Types.ObjectId[] = association.bookings
                const newBookedItems = this.itemListToIdArray(data.itemList)
                const updatedBookedItems = currentlyBookedItems.concat(newBookedItems)
                association.bookings = updatedBookedItems
                await association.save({ session })
            })
        } catch (error) {
            throw new StatusError(500, 'Abort transaction')
        }
        finally {
            await session.endSession()
            return transactionResult
        }
    }

    async borrow(data: any): Promise<any> {
        const [items, association] = await this.dataCheck(data)
        const session = await mongoose.startSession()

        let transactionResult

        try {

            transactionResult = await session.withTransaction(async () => {

                for (const [i, item] of items.entries()) {
                    const updatedHistory = await this.historyBorrowPointer(item.history as unknown as HistoryType[])
                    if (!updatedHistory.association.equals(association._id)) throw new StatusError(400, `Le matériel ${item.name} n'a pas été réservé par l'association ${association.name}.`)
                    updatedHistory.borrowDate = new Date()
                    updatedHistory.borrowCondition = data.itemList[i].condition
                    updatedHistory.borrowUser = data.userId
                    await updatedHistory.save({ session })
                    item.condition = data.itemList[i].condition
                    await item.save({ session })
                }

                const currentlyBookedItems: mongoose.Types.ObjectId[] = association.bookings
                const currentlyBorrowedItems: mongoose.Types.ObjectId[] = association.items
                const newBorrowedItems = this.itemListToIdArray(data.itemList)

                let updatedBookedItems: mongoose.Types.ObjectId[] = []

                if (currentlyBookedItems.length != newBorrowedItems.length) {
                    updatedBookedItems = association.bookings.filter((item) => {
                        return !newBorrowedItems.find((element: any) => element == item);
                    });
                }

                association.bookings = updatedBookedItems

                const updatedBorrowedItems = currentlyBorrowedItems.concat(newBorrowedItems)
                association.items = updatedBorrowedItems
                await association.save({ session })
            })
        } catch (error) {
            throw new StatusError(500, 'Abort transaction')
        }
        finally {
            await session.endSession()
            return transactionResult
        }
    }

    async cancel(data: any): Promise<any> {
        const [items, association] = await this.dataCheck(data)

        const session = await mongoose.startSession()

        let transactionResult

        try {

            transactionResult = await session.withTransaction(async () => {

                for (const [i, item] of items.entries()) {
                    const updatedHistory = await this.historyCancelPointer(item.history as unknown as HistoryType[], association._id)
                    if (!updatedHistory) throw new StatusError(500, "Erreur lors de l'annulation")
                    updatedHistory.returnDate = new Date()
                    updatedHistory.returnUser = data.userId

                    await updatedHistory.save()
                    await item.save()
                }

                const currentlyBookedItems = association.bookings
                const cancelledItems = this.itemListToIdArray(data.itemList)

                let updatedBookedItems: mongoose.Types.ObjectId[] = []

                if (currentlyBookedItems.length != cancelledItems.length) {
                    updatedBookedItems = association.bookings.filter((item) => {
                        return !cancelledItems.find((element: any) => element == item);
                    });
                }

                association.bookings = updatedBookedItems
                await association.save({ session })
            })
        } catch (error) {
            throw new StatusError(500, 'Abort transaction')
        }
        finally {
            await session.endSession()
            return transactionResult
        }
    }

    async targettedHistoryCancel(data: any): Promise<any> {
        data.itemList = []
        const [items, association] = await this.dataCheck(data)

        const session = await mongoose.startSession()

        let transactionResult

        try {

            transactionResult = await session.withTransaction(async () => {

                const updatedHistory = await HistoryModel.findById(data.historyId)
                if (!updatedHistory) throw new StatusError(500, "Erreur lors de l'annulation")
                const updatedItem = await Item.findById(updatedHistory.item)
                if (!updatedItem) throw new StatusError(500, "Erreur lors de l'annulation")

                updatedHistory.returnDate = new Date()
                updatedHistory.returnUser = data.userId

                await updatedHistory.save()
                await updatedItem.save()

                const currentlyBookedItems = association.bookings
                const cancelledItems = [updatedItem._id]

                let updatedBookedItems: mongoose.Types.ObjectId[] = []

                if (currentlyBookedItems.length != cancelledItems.length) {
                    updatedBookedItems = association.bookings.filter((item) => {
                        return !cancelledItems.find((element: any) => element == item);
                    });
                }

                association.bookings = updatedBookedItems
                await association.save({ session })
            })
        } catch (error) {
            throw new StatusError(500, 'Abort transaction')
        }
        finally {
            await session.endSession()
            return transactionResult
        }
    }

    async return(data: any): Promise<any> {
        const [items, association] = await this.dataCheck(data)

        const session = await mongoose.startSession()

        let transactionResult

        try {

            transactionResult = await session.withTransaction(async () => {

                for (const [i, item] of items.entries()) {
                    const updatedHistory = await this.historyReturnPointer(item.history as unknown as HistoryType[])
                    // Garder check asso?
                    if (!updatedHistory.association.equals(association._id)) throw new StatusError(400, `Le matériel ${item.name} n'a pas été emprunté par l'association ${association.name}.`)
                    updatedHistory.returnDate = new Date()
                    updatedHistory.returnCondition = data.itemList[i].condition
                    updatedHistory.returnUser = data.userId
                    await updatedHistory.save()
                    item.condition = data.itemList[i].condition
                    await item.save()
                }

                const currentlyBorrowedItems = association.items
                const returnedItems = this.itemListToIdArray(data.itemList)

                let updatedRemainingItems: mongoose.Types.ObjectId[] = []

                if (currentlyBorrowedItems.length != returnedItems.length) {
                    updatedRemainingItems = association.items.filter((item) => {
                        return !returnedItems.find((element: any) => element == item);
                    });
                }
                association.items = updatedRemainingItems
                await association.save({ session })
            })
        } catch (error) {
            throw new StatusError(500, 'Abort transaction')
        }
        finally {
            await session.endSession()
            return transactionResult
        }
    }
    
    async stats(): Promise<any> {
        return HistoryModel.find({})
    }
}