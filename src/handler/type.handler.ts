import { NextFunction, Request, Response } from "express";
import { StatusError } from "../core/error";
import { IService } from "../core/service.interface";
import { TypeDTO } from "../dto/type.dto";

export class TypeHandler {

    private typeService: IService<TypeDTO>

    constructor(service: IService<TypeDTO>) {
        this.typeService = service
    }

    getTypes = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await this.typeService.findAll();
            res.status(200).json(result)
        } catch (err) {
            next(err)
        }
    }

    getTypeById = async (req: Request, res: Response, next: NextFunction) => {
        let requestedId: string = req.params.id
        try {
            const result = await this.typeService.findById(requestedId);
            if (result === null) throw new StatusError(404, "Ce type de matériel n'existe pas.")
            res.status(200).json(result)
        } catch (err) {
            next(err)
        }
    }

    createType = async (req: Request, res: Response, next: NextFunction) => {
        const { name } = req.body
        try {
            if (!name) throw new StatusError(500, 'Erreur lors de la création.')
            const result = await this.typeService.create({ name })
            if (!result) throw new StatusError(500, 'Erreur lors de la création.')
            return res.status(200).json({ message: "Le type de matériel a bien été créé.", result })
        } catch (err) {
            next(err)
        }
    }

    updateType = async (req: Request, res: Response, next: NextFunction) => {
        const typeId = req.params.id
        const { name } = req.body

        try {
            if (!name) throw new StatusError(500, 'Erreur lors de la modification.')
            const result: any = await this.typeService.update({ name }, typeId)
            if (!result) throw new StatusError(500, 'Erreur lors de la modification.')
            return res.status(200).json({ message: "Le type de matériel a bien été modifié." })
        } catch (err) {
            next(err)
        }

    }

    deleteType = async (req: Request, res: Response, next: NextFunction) => {
        const id = req.params.id

        try {
            const result = await this.typeService.delete(id)
            if (!result) throw new StatusError(500, 'Erreur lors de la suppression.')
            return res.status(200).json({ message: "Le type de matériel a bien été supprimé." })
        } catch (err) {
            next(err)
        }
    }
}