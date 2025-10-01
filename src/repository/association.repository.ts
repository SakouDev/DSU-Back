import { IAssociationRepository } from "../core/respository.interface"
import { AssociationDTO } from "../dto/association.dto"
import { AssociationMapper } from "../mapper/association.mapper"
import { Association } from "../database/models/association"
import { StatusError } from "../core/error"
import dayjs from "dayjs";
import toObject from 'dayjs/plugin/toObject'
import relativeTime from 'dayjs/plugin/relativeTime'
import isBetween from 'dayjs/plugin/isBetween'
dayjs.extend(toObject)
dayjs.extend(relativeTime)
dayjs.extend(isBetween)
import { HistoryModel } from "../database/models/history"
import { HistoryMapper } from "../mapper/history.mapper"

export class AssociationRepository implements IAssociationRepository {
    async findAll(): Promise<AssociationDTO[]> {
        return Association.find({}).populate([{
            path: 'items',
            populate: [{ path: 'type' }],
        },{
            path: 'bookings',
            populate: [{ path: 'type' }],
        }]).collation({locale: "fr"}).sort({name:1}).then((associations: any[]) => associations.map((association: any) => AssociationMapper.mapToDto(association)))
    }

    async findById(id: string): Promise<AssociationDTO | null> {
        const association = Association.findById(id).populate([{
            path: 'items',
            populate: [{ path: 'type' }],
        },{
            path: 'bookings',
            populate: [{ path: 'type' }],
        }]).collation({locale: "fr"}).sort({name:1})
        if (!association) throw new StatusError(404, "L'association n'existe pas.")
        return association.then((association: any) => AssociationMapper.mapToDto(association))
    }

    async create(data: AssociationDTO): Promise<any> {
        return Association.create(data).then((association: any) => AssociationMapper.mapToDto(association))
    }

    async update(data: AssociationDTO, id: string): Promise<any | string> {
        return Association.updateOne({ _id: id }, data)
    }

    async delete(id: string): Promise<any> {
        return Association.deleteOne({ _id: id })
    }
}