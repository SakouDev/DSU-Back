"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TypeRepository = void 0;
const type_mapper_1 = require("../mapper/type.mapper");
const type_1 = require("../database/models/type");
const error_1 = require("../core/error");
class TypeRepository {
    findAll() {
        return __awaiter(this, void 0, void 0, function* () {
            return type_1.Type.find({}).collation({ locale: "fr" }).sort({ name: 1 }).then((types) => types.map((type) => type_mapper_1.TypeMapper.mapToDto(type)));
        });
    }
    findById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            return type_1.Type.findById(id).then((type) => type_mapper_1.TypeMapper.mapToDto(type));
        });
    }
    create(data) {
        return __awaiter(this, void 0, void 0, function* () {
            const existingTypes = yield type_1.Type.find({});
            const checkType = existingTypes.filter((type) => type.name == data.name);
            if (checkType.length > 0)
                throw new error_1.StatusError(409, 'Ce type de matériel existe déjà.');
            return type_1.Type.create(data).then((type) => type_mapper_1.TypeMapper.mapToDto(type));
        });
    }
    update(data, id) {
        return __awaiter(this, void 0, void 0, function* () {
            return type_1.Type.updateOne({ _id: id }, data);
        });
    }
    delete(id) {
        return __awaiter(this, void 0, void 0, function* () {
            return type_1.Type.deleteOne({ _id: id });
        });
    }
}
exports.TypeRepository = TypeRepository;
