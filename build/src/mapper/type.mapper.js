"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TypeMapper = void 0;
const functions_1 = require("../core/functions");
class TypeMapper {
    static mapToDto(type) {
        if (type === null)
            return null;
        return {
            _id: type._id,
            name: (0, functions_1.capitalizeFirstLetter)(type.name),
        };
    }
}
exports.TypeMapper = TypeMapper;
