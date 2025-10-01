import { Item, ItemType } from './../database/models/item';
import { IRoomRepository } from "../core/respository.interface"
import { Room, RoomType } from '../database/models/room';
import { RoomDTO } from '../dto/room.dto';
import { RoomMapper } from '../mapper/room.mapper';
import { RoomHistory, RoomHistoryType } from '../database/models/roomHistory';
import { StatusError } from '../core/error';
import { HistoryModel, HistoryType } from "../database/models/history"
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

export class RoomRepository implements IRoomRepository {

    async findAll(): Promise<RoomDTO[]> {
        return Room.find({}).collation({ locale: "fr" }).sort({ floor: 1, name: 1 }).then((items: any[]) => items.map((item: any) => RoomMapper.mapToDto(item)))
    }

    async findById(id: string): Promise<[RoomDTO, any] | null> {
        let chosenRoom = await Room.findById(id).then((item: any) => RoomMapper.mapToDto(item))

        if (chosenRoom == null) return null
        let chosenRoomHistories = await RoomHistory.find().where('room').equals(chosenRoom._id)

        //TODO Intégrer au update pour edit des réservations, ça marche
        // chosenRoomHistories.forEach((history) => {
        //     history.informations.forEach(async (day: any) => {
        //         if (day._id.equals('64525581a5635e145e70abe5')) {
        //             let chosenHistory = await RoomHistory.findById(history._id)
        //             if (chosenHistory == null) throw new StatusError(500, 'Erreur serveur.')
        //             let updatedData = chosenHistory.informations
        //             updatedData.splice(1,1)
        //             chosenHistory.informations = updatedData
        //             await chosenHistory.save()
        //         }
        //     })
        // })

        return [chosenRoom, chosenRoomHistories]
    }

    async create(data: RoomDTO): Promise<any> {
        return Room.create(data)
    }

    async update(data: any, id: string): Promise<any | string> {
        return Room.updateOne({ _id: id }, data)
    }

    async delete(id: string): Promise<any> {
        return Room.deleteOne({ _id: id })
    }
}