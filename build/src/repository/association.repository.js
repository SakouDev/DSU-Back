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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AssociationRepository = void 0;
const association_mapper_1 = require("../mapper/association.mapper");
const association_1 = require("../database/models/association");
const error_1 = require("../core/error");
const dayjs_1 = __importDefault(require("dayjs"));
const toObject_1 = __importDefault(require("dayjs/plugin/toObject"));
const relativeTime_1 = __importDefault(require("dayjs/plugin/relativeTime"));
const isBetween_1 = __importDefault(require("dayjs/plugin/isBetween"));
dayjs_1.default.extend(toObject_1.default);
dayjs_1.default.extend(relativeTime_1.default);
dayjs_1.default.extend(isBetween_1.default);
class AssociationRepository {
    findAll() {
        return __awaiter(this, void 0, void 0, function* () {
            return association_1.Association.find({}).populate([{
                    path: 'items',
                    populate: [{ path: 'type' }],
                }, {
                    path: 'bookings',
                    populate: [{ path: 'type' }],
                }]).collation({ locale: "fr" }).sort({ name: 1 }).then((associations) => associations.map((association) => association_mapper_1.AssociationMapper.mapToDto(association)));
        });
    }
    findById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const association = association_1.Association.findById(id).populate([{
                    path: 'items',
                    populate: [{ path: 'type' }],
                }, {
                    path: 'bookings',
                    populate: [{ path: 'type' }],
                }]).collation({ locale: "fr" }).sort({ name: 1 });
            if (!association)
                throw new error_1.StatusError(404, "L'association n'existe pas.");
            return association.then((association) => association_mapper_1.AssociationMapper.mapToDto(association));
        });
    }
    create(data) {
        return __awaiter(this, void 0, void 0, function* () {
            return association_1.Association.create(data).then((association) => association_mapper_1.AssociationMapper.mapToDto(association));
        });
    }
    update(data, id) {
        return __awaiter(this, void 0, void 0, function* () {
            return association_1.Association.updateOne({ _id: id }, data);
        });
    }
    delete(id) {
        return __awaiter(this, void 0, void 0, function* () {
            return association_1.Association.deleteOne({ _id: id });
        });
    }
}
exports.AssociationRepository = AssociationRepository;
