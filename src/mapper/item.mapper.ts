import { ItemDTO } from "../dto/item.dto";
import { TypeDTO } from "../dto/type.dto";
import { HistoryMapper } from "./history.mapper";
import { TypeMapper } from "./type.mapper";

export class ItemMapper {
    static mapToDto(item: ItemDTO | null): ItemDTO {
        console.log("ItemMapper - mapToDto - item:", item);
        if (item === null) return null as unknown as ItemDTO;
        const itemType: TypeDTO = item.type as unknown as TypeDTO

        return {
            _id: item._id,
            name: item.name,
            type: TypeMapper.mapToDto(itemType).name,
            condition: item.condition,
            repair: item.repair,
            history: HistoryMapper.mapToDto(item.history),
            createdAt: item.createdAt,
            updatedAt: item.updatedAt
        }
    }

    static mapToDtoAssoDetail(items: ItemDTO[]): ItemDTO[] {
        //Useless?
        // if (items.length == 0) return [] as unknown as ItemDTO[];

        return items.map(item => {
            const itemType: TypeDTO = item.type as unknown as TypeDTO

            return {
                _id: item._id,
                name: item.name,
                type: TypeMapper.mapToDto(itemType).name,
                condition: item.condition,
                repair: item.repair,
            }
        })
    }
}