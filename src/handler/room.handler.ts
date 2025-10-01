import { Request, Response, NextFunction } from "express";
import { StatusError } from "../core/error";
import { IRoomService } from "../core/service.interface";

export class RoomHandler {

    private roomService: IRoomService

    constructor(service: IRoomService) {
        this.roomService = service
    }

    getRooms = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await this.roomService.findAll();
            res.status(200).json(result)
        } catch (err) {
            next(err)
        }
    }

    getRoomById = async (req: Request, res: Response, next: NextFunction) => {
        let requestedId = req.params.id

        try {
            const result = await this.roomService.findById(requestedId);
            if (result === null) throw new StatusError(404, "La salle demandée n'existe pas.")
            res.status(200).json(result)
        } catch (err) {
            next(err)
        }
    }

    createRoom = async (req: Request, res: Response, next: NextFunction) => {
        const { name, floor, slots } = req.body

        try {
            const result = await this.roomService.create({ name, floor, slots })
            if (!result) throw new StatusError(500, 'Erreur lors de la création.')
            return res.status(200).json({ message: "La salle a bien été créée.", result })
        } catch (err) {
            next(err)
        }
    }

    updateRoom = async (req: Request, res: Response, next: NextFunction) => {
        const itemId = req.params.id
        const { name, floor, slots } = req.body

        let formatedData: any = {}
        if (name) formatedData.name = name
        if (floor) formatedData.floor = floor
        if (slots) formatedData.slots = slots

        try {
            const result = await this.roomService.update(formatedData, itemId)
            if (!result) throw new StatusError(500, 'Erreur lors de la modification.')
            return res.status(200).json({ message: "La salle a bien été modifiée." })
        } catch (err) {
            next(err)
        }
    }

    deleteRoom = async (req: Request, res: Response, next: NextFunction) => {
        const id = req.params.id
        try {
            const result = await this.roomService.delete(id)
            if (!result) throw new StatusError(500, 'Erreur lors de la suppression.')
            return res.status(200).json({ message: "La salle a bien été supprimée." })
        } catch (err) {
            next(err)
        }
    }
}