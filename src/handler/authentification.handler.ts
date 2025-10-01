import { Request, Response, NextFunction } from "express";
import { IAuthService } from "../core/service.interface";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"
import { StatusError } from "../core/error";

export class AuthHandler {

    private authService: IAuthService

    constructor(service: IAuthService) {
        this.authService = service
    }

    login = async (req: Request, res: Response, next: NextFunction) => {
        const { mail, password } = req.body
        try {
            if (!mail || !password) throw new StatusError(400, 'Veuillez renseigner tous les champs demandés.')
            const result = await this.authService.login(mail, password)
            return res.status(200).json({ data: result })
        } catch (err) {
            next(err)
        }
    };

    forgottenPassword = async (req: Request, res: Response, next: NextFunction) => {
        const { mail } = req.body
        try {
            if (!mail) throw new StatusError(400, 'Veuillez renseigner une adresse mail.')
            const result = await this.authService.forgottenPassword(mail)
            //TODO response
            if (!result) return res.status(401).json('ERREUR');
            return res.status(200).json({ message: "Code de vérification envoyé à l'adresse mail renseignée." })
        } catch (err) {
            next(err)
        }
    }

    resetPassword = async (req: Request, res: Response, next: NextFunction) => {
        const { mail, token, newPassword, passwordConfirmation } = req.body
        try {
            if (!mail || !token || !newPassword || !passwordConfirmation) throw new StatusError(400, 'Veuillez renseigner tous les champs demandés.')
            const result = await this.authService.resetPassword(mail, token, newPassword, passwordConfirmation)
            //TODO response
            if (!result) return res.status(401).json('ERREUR');
            return res.status(200).json({ message: 'Le mot de passe a bien été modifié.' })
        } catch (err) {
            next(err)
        }
    }
}