import { IUserRepository } from "../core/respository.interface";
import { IAuthService } from "../core/service.interface";
import { UserDTO } from "../dto/user.dto";
import bcrypt from "bcrypt";
import { StatusError } from "../core/error";
import { EmailService } from "./mail.service";
import dayjs from "dayjs";
import { UserMapper } from "../mapper/user.mapper";

export class AuthService implements IAuthService {

    private userRepository: IUserRepository;
    private emailService: EmailService

    constructor(_userRepository: IUserRepository, emailService: EmailService) {
        this.userRepository = _userRepository;
        this.emailService = emailService;
    }

    async login(mail: string, password: string): Promise<any> {
        const user: UserDTO | null = await this.userRepository.findByMail(mail.toLowerCase())
        if (!user) throw new StatusError(401, 'Identifiants incorrects.')
        const passwordCheck = await bcrypt.compare(password, user!.password!)
        if (!passwordCheck) throw new StatusError(401, 'Identifiants incorrects.')
        return UserMapper.mapToDto(user)
    }

    async forgottenPassword(mail: string): Promise<any> {
        const user = await this.userRepository.findByMail(mail.toLowerCase())
        try {
            const newPassword = Math.random().toString(36).substr(2, 8)
            const mailData = await this.emailService.sendMail(
                mail,
                'Mot de passe oublié',
                `Voici votre token pour changer votre mot de passe: ${newPassword}\n \n Pensez à aller le changer. \n \n Envoyé le ${dayjs(new Date).format('DD/MM/YYYY à HH:mm.')}`
            )
            if (mailData) {
                console.log('OK')
                if (user) {
                    const updatedUser = await this.userRepository.update({ token: newPassword }, user._id!)
                }
                return mailData
            } else {
                console.log('pas OK')
                return { success: 'success' }
            }
        } catch (error) {
            console.log(error)
        }
    }

    async resetPassword(mail: string, token: string, newPassword: string, passwordConfirmation: string): Promise<any> {
        const user = await this.userRepository.findByMail(mail.toLowerCase())
        if (!user) throw new StatusError(400, 'Token incorrect.')
        if (token != user.token) throw new StatusError(400, 'Token incorrect.')
        if (newPassword != passwordConfirmation) throw new StatusError(400, 'Les deux mots de passe ne sont pas identiques.')

        let hashedPassword = await bcrypt.hash(newPassword, 10);
        const updatedPassword = await this.userRepository.update({ password: hashedPassword, token: null }, user._id!)
        return updatedPassword
    }
}