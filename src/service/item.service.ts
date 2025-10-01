import { exportedUserRepository } from "../core/initialisation";
import { IItemRepository } from "../core/respository.interface";
import { IItemService } from "../core/service.interface";
import { ItemDTO } from "../dto/item.dto"
import { ItemType } from "../database/models/item";

export class ItemService implements IItemService {

    private itemRepository: IItemRepository;

    constructor(_itemRepository: IItemRepository) {
        this.itemRepository = _itemRepository;
    }

    async findAll(): Promise<ItemDTO[]> {
        return this.itemRepository.findAll()
    }

    async findById(id: string): Promise<ItemDTO | null> {
        return this.itemRepository.findById(id)
    }

    async create(data: ItemDTO): Promise<ItemDTO | undefined> {
        return this.itemRepository.create(Object.assign(data, { history: [] }))
    }

    async update(data: ItemDTO, id: string): Promise<string | boolean | undefined> {
        return this.itemRepository.update(data, id)
    }

    async delete(id: string): Promise<boolean> {
        return this.itemRepository.delete(id)
    }

    //TODO DELETE PLUS TARD
    async deleteHistory(id: string): Promise<boolean> {
        return this.itemRepository.deleteHistory(id)
    }

    async fake(data: any): Promise<ItemType[]> {
        return this.itemRepository.fake(data)
    }
}