import { IRepository } from "../core/respository.interface";
import { IService } from "../core/service.interface";
import { TypeDTO } from "../dto/type.dto"

export class TypeService implements IService<TypeDTO> {

    private typeRepository: IRepository<TypeDTO>;

    constructor(_typeRepository: IRepository<TypeDTO>) {
        this.typeRepository = _typeRepository;
    }

    async findAll(): Promise<TypeDTO[]> {
        return this.typeRepository.findAll()
    }

    async findById(id: string): Promise<TypeDTO | null> {
        return this.typeRepository.findById(id)
    }

    async create(data: TypeDTO): Promise<TypeDTO | undefined> {
        return this.typeRepository.create(data)
    }

    async update(data: TypeDTO, id: string): Promise<string | boolean | undefined> {
        return this.typeRepository.update(data, id)
    }

    async delete(id: string): Promise<boolean> {
        return this.typeRepository.delete(id)
    }
}