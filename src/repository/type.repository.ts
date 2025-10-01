import { IRepository } from "../core/respository.interface"
import { TypeDTO } from "../dto/type.dto"
import { TypeMapper } from "../mapper/type.mapper"
import { Type, TypeType } from "../database/models/type"
import { StatusError } from "../core/error"

export class TypeRepository implements IRepository<TypeDTO> {
    async findAll(): Promise<TypeDTO[]> {
        return Type.find({}).collation({locale: "fr"}).sort({name:1}).then((types: TypeType[]) => types.map((type: TypeType) => TypeMapper.mapToDto(type)))
    }

    async findById(id: string): Promise<TypeDTO | null> {
        return Type.findById(id).then((type: any) => TypeMapper.mapToDto(type))
    }

    async create(data: TypeDTO): Promise<any> { 
        const existingTypes = await Type.find({})
        const checkType = existingTypes.filter((type: any) => type.name == data.name)
        if (checkType.length > 0) throw new StatusError(409, 'Ce type de matériel existe déjà.')
        return Type.create(data).then((type: TypeType) => TypeMapper.mapToDto(type))
    }

    async update(data: TypeDTO, id: string): Promise<any | string> {
        return Type.updateOne({ _id: id }, data)
    }

    async delete(id: string): Promise<any> {
        return Type.deleteOne({ _id: id })
    }
}