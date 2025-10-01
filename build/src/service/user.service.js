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
exports.UserService = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
class UserService {
    constructor(_userRepository) {
        this.userRepository = _userRepository;
    }
    findAll() {
        return __awaiter(this, void 0, void 0, function* () {
            return this.userRepository.findAll();
        });
    }
    findById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            return this.userRepository.findById(id);
        });
    }
    create(data) {
        return __awaiter(this, void 0, void 0, function* () {
            let hashedPassword = yield bcrypt_1.default.hash(data.password, 10);
            const formatedData = {
                firstName: data.firstName.toLowerCase(),
                lastName: data.lastName.toLowerCase(),
                mail: data.mail.toLowerCase(),
                password: hashedPassword
            };
            return this.userRepository.create(formatedData);
        });
    }
    //TODO Que superadmin peut edit les autres
    update(data, id) {
        return __awaiter(this, void 0, void 0, function* () {
            let formatedData = {};
            if (data.firstName)
                formatedData.firstName = data.firstName.toLowerCase();
            if (data.lastName)
                formatedData.lastName = data.lastName.toLowerCase();
            if (data.mail)
                formatedData.mail = data.mail.toLowerCase();
            if (data.password) {
                let hashedPassword = yield bcrypt_1.default.hash(data.password, 10);
                Object.assign(formatedData, { password: hashedPassword });
            }
            return this.userRepository.update(formatedData, id);
        });
    }
    delete(id) {
        return __awaiter(this, void 0, void 0, function* () {
            return this.userRepository.delete(id);
        });
    }
}
exports.UserService = UserService;
