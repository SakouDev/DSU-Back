import { Request, Response, NextFunction } from "express";
import { StatusError } from "../core/error";
import { IUserService } from "../core/service.interface";

export class UserHandler {

    private userService: IUserService

    constructor(service: IUserService) {
        this.userService = service
    }

    getUsers = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await this.userService.findAll();
            res.status(200).json(result)
        } catch (err) {
            res.status(500).json(err)
        }
    }

    getUserById = async (req: Request, res: Response, next: NextFunction) => {
        let requestedId: string = req.params.id
        try {
            const result = await this.userService.findById(requestedId);
            if (result === null) throw new StatusError(404,"L'utilisateur demandé n'existe pas.")
            res.status(200).json(result)
        } catch (err) {
            next(err)
        }
    }

    createUser = async (req: Request, res: Response, next: NextFunction) => {
        const { firstName, lastName, password, mail, admin } = req.body
        try {
            const result = await this.userService.create({ firstName, lastName, password, mail, admin })
            return res.status(200).json({ message: "L'utilisateur a bien été créé.", result })
        } catch (err) {
            next(err)
        }
    }

    updateUser = async (req: Request, res: Response, next: NextFunction) => {
        const userId = req.params.id
        const { firstName, lastName, password, mail, admin } = req.body
        
        try {
            const result: any = await this.userService.update({ firstName, lastName, password, mail, admin }, userId)
            if (!result.acknowledged) throw new Error('Erreur lors de la modification.')
            if (result.matchedCount == 0) throw new StatusError(404, "L'utilisateur demandé n'existe pas.")
            if (result.matchedCount != 0 && result.modifiedCount == 0) throw new StatusError(500, "Erreur lors de la modification.")
            return res.status(200).json({ message: "L'utilisateur a bien été modifié." })
        } catch (err) {
            next(err)
        }
    }

    deleteUser = async (req: Request, res: Response, next: NextFunction) => {
        const id = req.params.id

        try {
            const result = await this.userService.delete(id)
            if (!result) throw new StatusError(500, 'Erreur lors de la suppression.')
            return res.status(200).json({ message: "L'utilisateur a bien été supprimé." })
        } catch (err) {
            next(err)
        }
    }
}