import { AssociationDTO } from "../dto/association.dto"; 
import { ItemDTO } from "../dto/item.dto";
import { ItemMapper } from "./item.mapper";

export class AssociationMapper {
    static mapToDto(association: AssociationDTO | null): AssociationDTO {
        if (association === null) return {
            _id : 'Association archivée',
            name: 'Association archivée',
            manager: 'Association archivée',
            address: 'Association archivée',
            phone: 'Association archivée',
            mail: 'Association archivée',
            bookings: [] as unknown as string[],
            items: [] as unknown as string[],
            subscription:'Association archivée' 
        } as unknown as AssociationDTO;

        let bookedItems : ItemDTO[] = []
        let borrowedItems : ItemDTO[] = []
        if (association.bookings!.length != 0) {
            bookedItems = association.bookings as unknown as ItemDTO[]
        }
        if (association.items!.length != 0) {
            borrowedItems = association.items as unknown as ItemDTO[]
        }

        return {
            _id : association._id,
            name: association.name,
            manager: association.manager,
            address: association.address,
            phone: association.phone,
            mail: association.mail,
            bookings: ItemMapper.mapToDtoAssoDetail(bookedItems) as unknown as string[],
            items: ItemMapper.mapToDtoAssoDetail(borrowedItems) as unknown as string[],
            subscription: association.subscription 
        }
    }
}