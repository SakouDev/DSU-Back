import { IUserRepository } from "../core/respository.interface"
import { UserDTO } from "../dto/user.dto"
import { UserMapper } from "../mapper/user.mapper"
import { User } from "../database/models/user"
import { StatusError } from "../core/error"

export class UserRepository implements IUserRepository {
    async findAll(): Promise<UserDTO[]> {
        return User.find({}).collation({locale: "fr"}).sort({firstName:1}).then((users: any[]) => users.map((user: any) => UserMapper.mapToDto(user)))
    }

    async findById(id: string): Promise<UserDTO | null> {
        return User.findById(id).then((user: any) => UserMapper.mapToDto(user))
    }

    async findByMail(mail: string): Promise<UserDTO | null> {
        return User.findOne({ mail: mail })
    }

    async create(data: UserDTO): Promise<any> {
        const existingUsers = await User.find({})
        const checkMail = existingUsers.filter((user: any) => user.mail == data.mail)
        if (checkMail.length > 0) throw new StatusError(409, 'Déjà un utilisateur avec ce mail.')

        return User.create(data).then((user: any) => UserMapper.mapToDto(user))
    }

    async update(data: any, id: string): Promise<any | string> {
        return User.updateOne({ _id: id }, data)
    }

    async delete(id: string): Promise<any> {
        return User.deleteOne({ _id: id })
    }
}