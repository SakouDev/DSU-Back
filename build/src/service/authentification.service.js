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
exports.AuthService = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const error_1 = require("../core/error");
const dayjs_1 = __importDefault(require("dayjs"));
const user_mapper_1 = require("../mapper/user.mapper");
class AuthService {
    constructor(_userRepository, emailService) {
        this.userRepository = _userRepository;
        this.emailService = emailService;
    }
    login(mail, password) {
        return __awaiter(this, void 0, void 0, function* () {
            const user = yield this.userRepository.findByMail(mail.toLowerCase());
            if (!user)
                throw new error_1.StatusError(401, 'Identifiants incorrects.');
            const passwordCheck = yield bcrypt_1.default.compare(password, user.password);
            if (!passwordCheck)
                throw new error_1.StatusError(401, 'Identifiants incorrects.');
            return user_mapper_1.UserMapper.mapToDto(user);
        });
    }
    forgottenPassword(mail) {
        return __awaiter(this, void 0, void 0, function* () {
            const user = yield this.userRepository.findByMail(mail.toLowerCase());
            try {
                const newPassword = Math.random().toString(36).substr(2, 8);
                const mailData = yield this.emailService.sendMail(mail, 'Mot de passe oublié', `Voici votre token pour changer votre mot de passe: ${newPassword}\n \n Pensez à aller le changer. \n \n Envoyé le ${(0, dayjs_1.default)(new Date).format('DD/MM/YYYY à HH:mm.')}`);
                if (mailData) {
                    console.log('OK');
                    if (user) {
                        const updatedUser = yield this.userRepository.update({ token: newPassword }, user._id);
                    }
                    return mailData;
                }
                else {
                    console.log('pas OK');
                    return { success: 'success' };
                }
            }
            catch (error) {
                console.log(error);
            }
        });
    }
    resetPassword(mail, token, newPassword, passwordConfirmation) {
        return __awaiter(this, void 0, void 0, function* () {
            const user = yield this.userRepository.findByMail(mail.toLowerCase());
            if (!user)
                throw new error_1.StatusError(400, 'Token incorrect.');
            if (token != user.token)
                throw new error_1.StatusError(400, 'Token incorrect.');
            if (newPassword != passwordConfirmation)
                throw new error_1.StatusError(400, 'Les deux mots de passe ne sont pas identiques.');
            let hashedPassword = yield bcrypt_1.default.hash(newPassword, 10);
            const updatedPassword = yield this.userRepository.update({ password: hashedPassword, token: null }, user._id);
            return updatedPassword;
        });
    }
}
exports.AuthService = AuthService;
