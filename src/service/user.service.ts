import { IUserService } from "../core/service.interface";
import { IUserRepository } from "../core/respository.interface";
import { UserDTO } from "../dto/user.dto";
import bcrypt from "bcrypt";

export class UserService implements IUserService {

    private userRepository: IUserRepository;

    constructor(_userRepository: IUserRepository) {
        this.userRepository = _userRepository;
    }

    async findAll(): Promise<UserDTO[]> {
        return this.userRepository.findAll()
    }

    async findById(id: string): Promise<UserDTO | null> {
        return this.userRepository.findById(id)
    }

    async create(data: UserDTO): Promise<UserDTO | undefined> {
        let hashedPassword = await bcrypt.hash(data.password!, 10);
        const formatedData = {
            firstName: data.firstName.toLowerCase(),
            lastName: data.lastName.toLowerCase(),
            mail: data.mail.toLowerCase(),
            password: hashedPassword
        }
        return this.userRepository.create(formatedData)
    }

    //TODO Que superadmin peut edit les autres
    async update(data: UserDTO, id: string): Promise<string | boolean | undefined> {
        let formatedData: Partial<UserDTO> = {}

        if (data.firstName) formatedData.firstName = data.firstName.toLowerCase()
        if (data.lastName) formatedData.lastName = data.lastName.toLowerCase()
        if (data.mail) formatedData.mail = data.mail.toLowerCase()

        if (data.password) {
            let hashedPassword = await bcrypt.hash(data.password!, 10);
            Object.assign(formatedData, { password: hashedPassword })
        }

        return this.userRepository.update(formatedData, id)
    }

    async delete(id: string): Promise<boolean> {
        return this.userRepository.delete(id)
    }
}