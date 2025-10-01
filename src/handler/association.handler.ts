import { Request, Response, NextFunction } from "express";
import { StatusError } from "../core/error";
import { IAssociationService, IService } from "../core/service.interface";
import { AssociationDTO } from "../dto/association.dto";

export class AssociationHandler {

    private associationService: IAssociationService

    constructor(service: IAssociationService) {
        this.associationService = service
    }

    getAssociations = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await this.associationService.findAll();
            res.status(200).json(result)
        } catch (err) {
            next(err)
        }
    }

    getAssociationById = async (req: Request, res: Response, next: NextFunction) => {
        let requestedId: string = req.params.id
        try {
            const result = await this.associationService.findById(requestedId);
            if (result === null) throw new StatusError(404, "L'association demandée n'existe pas.")
            res.status(200).json(result)
        } catch (err) {
            next(err)
        }
    }

    createAssociation = async (req: Request, res: Response, next: NextFunction) => {
        const { name, manager, address, phone, mail } = req.body
        try {
            const result = await this.associationService.create({ name, manager, address, phone, mail })
            return res.status(200).json({ message: "L'association a bien été créée.", result })
        } catch (err) {
            next(err)
        }
    }

    updateAssociation = async (req: Request, res: Response, next: NextFunction) => {
        const associationId = req.params.id
        const { name, manager, address, phone, mail, subscription } = req.body

        try {
            const result: any = await this.associationService.update({ name, manager, address, phone, mail, subscription }, associationId)
            if (!result) throw new StatusError(500, 'Erreur lors de la modification.')
            return res.status(200).json({ message: "L'association a bien été modifiée." })
        } catch (err) {
            next(err)
        }

    }

    deleteAssociation = async (req: Request, res: Response, next: NextFunction) => {
        const id = req.params.id

        try {
            const result = await this.associationService.delete(id)
            if (result) return res.status(200).json({ message: "L'association a bien été supprimée." })
            return res.status(404).send()
        } catch (err) {
            next(err)
        }
    }
}