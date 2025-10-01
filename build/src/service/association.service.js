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
exports.AssociationService = void 0;
class AssociationService {
    constructor(_associationRepository) {
        this.associationRepository = _associationRepository;
    }
    findAll() {
        return __awaiter(this, void 0, void 0, function* () {
            return this.associationRepository.findAll();
        });
    }
    findById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            return this.associationRepository.findById(id);
        });
    }
    create(data) {
        return __awaiter(this, void 0, void 0, function* () {
            return this.associationRepository.create(data);
        });
    }
    update(data, id) {
        return __awaiter(this, void 0, void 0, function* () {
            if (data.subscription) {
                let subscription = new Date(data.subscription);
                data.subscription = new Date(subscription.setFullYear(subscription.getFullYear() + 1));
            }
            return this.associationRepository.update(data, id);
        });
    }
    delete(id) {
        return __awaiter(this, void 0, void 0, function* () {
            return this.associationRepository.delete(id);
        });
    }
}
exports.AssociationService = AssociationService;
