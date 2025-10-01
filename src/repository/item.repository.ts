import { Item, ItemType } from './../database/models/item';
import { IItemRepository } from "../core/respository.interface"
import { ItemDTO } from "../dto/item.dto"
import { ItemMapper } from "../mapper/item.mapper"
import { StatusError } from '../core/error';
import { ArchivedHistoryModel, HistoryModel, HistoryType } from "../database/models/history"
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

export class ItemRepository implements IItemRepository {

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

    async findAll(): Promise<ItemDTO[]> {


        //TODO ARCHIVAGE HISTORY

        // const allHistoryData = await HistoryModel.find()
        // const session = await mongoose.startSession()

        // let transactionConclusion;
        // let historyIdArray: any[] = []

        // try {
        //     let transactionResult = await session.withTransaction(async () => {
        //         //TODO Archivage

        //         allHistoryData.forEach(async(history: any) => {
        //             historyIdArray.push(history._id)
        //             const newHistory = new ArchivedHistoryModel({
        //                 requestDate: history.requestDate,
        //                 requestUser: history.requestUser,
        //                 plannedBorrowDate: history.plannedBorrowDate,
        //                 borrowDate: history.borrowDate,
        //                 borrowCondition: history.borrowCondition,
        //                 borrowUser: history.borrowUser,
        //                 plannedReturnDate: history.plannedReturnDate,
        //                 returnDate: history.returnDate,
        //                 returnCondition: history.returnCondition,
        //                 returnUser: history.returnUser,
        //                 type: history.type,
        //                 item: history.item,
        //                 association: history.association
        //             })
        //             console.log(newHistory)
        //             await newHistory.save({ session })
        //         })

        //         console.log(historyIdArray.length, allHistoryData.length)

        //         // const deletedHistories = await HistoryModel.deleteMany({ _id: { $in: historyIdArray } }, { session })
        //         // if (historyIdArray.length != allHistoryData.length) throw new StatusError(500, "Erreur lors de la suppression.")

        //         // deletedItem = await Item.deleteOne({ _id: id }, { session })
        //     })

        //     transactionConclusion = transactionResult
            
        // } catch (error) {
        //     throw new StatusError(500, 'Abort transaction')
        // }
        // finally {
        //     await session.endSession()
        //     console.log(transactionConclusion)
        // }



        return Item.find({}).populate([{
            path: 'history',
            populate: [{ path: 'association' }, { path: 'requestUser' }, { path: 'borrowUser' }, { path: 'returnUser' }],
        }, { path: 'type' }]).collation({ locale: "fr" }).sort({ name: 1 }).then((items: any[]) => items.map((item: any) => ItemMapper.mapToDto(item)))
    }

    async findById(id: string): Promise<ItemDTO | null> {
        let chosenItem = await Item.findById(id).populate([{
            path: 'history',
            populate: [{ path: 'association' }, { path: 'requestUser' }, { path: 'borrowUser' }, { path: 'returnUser' }],
        }, { path: 'type' }]).then((item: any) => ItemMapper.mapToDto(item))

        if (chosenItem == null) return null

        chosenItem.history = this.sortHistoryByDate(chosenItem.history)

        return chosenItem
    }

    async create(data: ItemDTO): Promise<any> {
        return Item.create(data)
    }

    async update(data: any, id: string): Promise<any | string> {
        return Item.updateOne({ _id: id }, data)
    }

    async delete(id: string): Promise<any> {
        const chosenItem = await Item.findById(id)
        if (!chosenItem) throw new StatusError(404, "Le matériel demandé n'existe pas.")

        const session = await mongoose.startSession()

        let deletedItem;
        let deletedCount;

        try {
            let transactionResult = await session.withTransaction(async () => {
                //TODO Archivage
                const deletedHistories = await HistoryModel.deleteMany({ _id: { $in: chosenItem.history } }, { session })
                if (!deletedHistories.acknowledged || deletedHistories.deletedCount != chosenItem.history.length) throw new StatusError(500, "Erreur lors de la suppression.")
                deletedCount = deletedHistories.deletedCount

                deletedItem = await Item.deleteOne({ _id: id }, { session })
            })
        } catch (error) {
            throw new StatusError(500, 'Abort transaction')
        }
        finally {
            await session.endSession()
            return deletedItem
        }
    }

    //TODO DELETE PLUS TARD
    async deleteHistory(id: string): Promise<any> {
        const chosenItem = await Item.findById(id)
        if (!chosenItem) throw new StatusError(404, "Le matériel demandé n'existe pas.")

        const session = await mongoose.startSession()

        let deletedItem;
        let deletedCount;

        try {
            let transactionResult = await session.withTransaction(async () => {
                const deletedHistories = await HistoryModel.deleteMany({ _id: { $in: chosenItem.history } }, { session })
                if (!deletedHistories.acknowledged || deletedHistories.deletedCount != chosenItem.history.length) throw new StatusError(500, "Erreur lors de la suppression.")
                deletedCount = deletedHistories.deletedCount

                chosenItem.history = []
                deletedItem = await chosenItem.save({ session })
            })
        } catch (error) {
            throw new StatusError(500, 'Abort transaction')
        }
        finally {
            await session.endSession()
            return deletedItem
        }
    }

    async fake(data: any): Promise<any> {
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
                        requestUser: data.userId,
                        plannedBorrowDate: data.plannedBorrowDate,
                        borrowDate: data.borrowBool ? data.plannedBorrowDate : null,
                        borrowUser: data.borrowBool ? data.userId : null,
                        borrowCondition: data.borrowBool ? data.itemList[i].condition : null,
                        plannedReturnDate: data.plannedReturnDate,
                        returnDate: data.returnBool ? data.plannedReturnDate : null,
                        returnUser: data.returnBool ? data.userId : null,
                        returnCondition: data.returnBool ? data.itemList[i].condition : null,
                        association: data.associationId,
                        item: item._id,
                        type: item.type
                    })

                    await newHistory.save({ session })

                    item.history!.push(newHistory._id)
                    await item.save({ session })
                }

                // Manual failed promise

                // const failHistory = new HistoryModel({
                //     requestDate: 5,
                // })

                // await failHistory.save({ session })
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