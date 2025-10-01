"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ItemMapper = void 0;
const history_mapper_1 = require("./history.mapper");
const type_mapper_1 = require("./type.mapper");
class ItemMapper {
    static mapToDto(item) {
        console.log("ItemMapper - mapToDto - item:", item);
        if (item === null)
            return null;
        const itemType = item.type;
        return {
            _id: item._id,
            name: item.name,
            type: type_mapper_1.TypeMapper.mapToDto(itemType).name,
            condition: item.condition,
            repair: item.repair,
            history: history_mapper_1.HistoryMapper.mapToDto(item.history),
            createdAt: item.createdAt,
            updatedAt: item.updatedAt
        };
    }
    static mapToDtoAssoDetail(items) {
        //Useless?
        // if (items.length == 0) return [] as unknown as ItemDTO[];
        return items.map(item => {
            const itemType = item.type;
            return {
                _id: item._id,
                name: item.name,
                type: type_mapper_1.TypeMapper.mapToDto(itemType).name,
                condition: item.condition,
                repair: item.repair,
            };
        });
    }
}
exports.ItemMapper = ItemMapper;
