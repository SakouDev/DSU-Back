import { IAssociationRepository } from "../core/respository.interface";
import { IAssociationService } from "../core/service.interface";
import { HistoryType } from "../database/models/history";
import { AssociationDTO } from "../dto/association.dto"

export class AssociationService implements IAssociationService {

    private associationRepository: IAssociationRepository;

    constructor(_associationRepository: IAssociationRepository) {
        this.associationRepository = _associationRepository;
    }

    async findAll(): Promise<AssociationDTO[]> {
        return this.associationRepository.findAll()
    }

    async findById(id: string): Promise<AssociationDTO | null> {
        return this.associationRepository.findById(id)
    }

    async create(data: AssociationDTO): Promise<AssociationDTO> {
        return this.associationRepository.create(data)
    }

    async update(data: AssociationDTO, id: string): Promise<string | boolean | undefined> {
        if (data.subscription) {
            let subscription = new Date(data.subscription as Date)
            data.subscription = new Date(subscription.setFullYear(subscription.getFullYear()+1))
        }
        return this.associationRepository.update(data, id)
    }

    async delete(id: string): Promise<boolean> {
        return this.associationRepository.delete(id)
    }
}