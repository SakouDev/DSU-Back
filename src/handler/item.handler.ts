import { Request, Response, NextFunction } from "express";
import { StatusError } from "../core/error";
import { IItemService } from "../core/service.interface";

export class ItemHandler {

    private itemService: IItemService

    constructor(service: IItemService) {
        this.itemService = service
    }

    getItems = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await this.itemService.findAll();
            res.status(200).json(result)
        } catch (err) {
            next(err)
        }
    }

    getItemById = async (req: Request, res: Response, next: NextFunction) => {
        let requestedId = req.params.id

        try {
            const result = await this.itemService.findById(requestedId);
            if (result === null) throw new StatusError(404, "Le matériel demandé n'existe pas.")
            res.status(200).json(result)
        } catch (err) {
            next(err)
        }
    }

    createItem = async (req: Request, res: Response, next: NextFunction) => {
        const { type, name, condition } = req.body

        try {
            const result = await this.itemService.create({ type, name, condition })
            if (!result) throw new StatusError(500, 'Erreur lors de la création.')
            return res.status(200).json({ message: "Le matériel a bien été créé.", result })
        } catch (err) {
            next(err)
        }
    }

    updateItem = async (req: Request, res: Response, next: NextFunction) => {
        const itemId = req.params.id
        const { type, name, condition, repair } = req.body

        let formatedData: any = {}
        if (name) formatedData.name = name
        if (type) formatedData.type = type
        if (condition) formatedData.condition = condition
        if (repair != undefined) formatedData.repair = repair

        try {
            const result = await this.itemService.update(formatedData, itemId)
            if (!result) throw new StatusError(500, 'Erreur lors de la modification.')
            return res.status(200).json({ message: "Le matériel a bien été modifié." })
        } catch (err) {
            next(err)
        }
    }

    deleteItem = async (req: Request, res: Response, next: NextFunction) => {
        const id = req.params.id

        try {
            const result = await this.itemService.delete(id)
            if (!result) throw new StatusError(500, 'Erreur lors de la suppression.')
            return res.status(200).json({ message: "Le matériel a bien été supprimé." })
        } catch (err) {
            next(err)
        }
    }

    deleteItemHistory = async (req: Request, res: Response, next: NextFunction) => {
        const id = req.params.id

        try {
            const result = await this.itemService.deleteHistory(id)
            if (!result) throw new StatusError(500, 'Erreur lors de la suppression.')
            return res.status(200).json({ message: "L'historique du matériel a bien été WIPED OUT." })
        } catch (err) {
            next(err)
        }
    }

    fake = async (req: Request, res: Response, next: NextFunction) => {
        const { itemList, associationId, userId, plannedBorrowDate, plannedReturnDate, borrowBool, returnBool } = req.body

        try {
            const result = await this.itemService.fake({ itemList, associationId, userId, plannedBorrowDate, plannedReturnDate, borrowBool, returnBool })
            if (!result) throw new StatusError(500, 'Erreur FAKE DATA.')
            return res.status(200).json({ message: "Les matériels ont bien été réservés." })
        } catch (err) {
            next(err)
        }
    }
}