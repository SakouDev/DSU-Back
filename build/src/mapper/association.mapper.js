"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AssociationMapper = void 0;
const item_mapper_1 = require("./item.mapper");
class AssociationMapper {
    static mapToDto(association) {
        if (association === null)
            return {
                _id: 'Association archivée',
                name: 'Association archivée',
                manager: 'Association archivée',
                address: 'Association archivée',
                phone: 'Association archivée',
                mail: 'Association archivée',
                bookings: [],
                items: [],
                subscription: 'Association archivée'
            };
        let bookedItems = [];
        let borrowedItems = [];
        if (association.bookings.length != 0) {
            bookedItems = association.bookings;
        }
        if (association.items.length != 0) {
            borrowedItems = association.items;
        }
        return {
            _id: association._id,
            name: association.name,
            manager: association.manager,
            address: association.address,
            phone: association.phone,
            mail: association.mail,
            bookings: item_mapper_1.ItemMapper.mapToDtoAssoDetail(bookedItems),
            items: item_mapper_1.ItemMapper.mapToDtoAssoDetail(borrowedItems),
            subscription: association.subscription
        };
    }
}
exports.AssociationMapper = AssociationMapper;
