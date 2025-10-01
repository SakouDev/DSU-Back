import { Request, Response, NextFunction } from "express";
import { StatusError } from "../core/error";
import { IBookingRoomService } from "../core/service.interface";

export class BookingRoomHandler {

    private roomService: IBookingRoomService

    constructor(service: IBookingRoomService) {
        this.roomService = service
    }

    getAgenda = async (req: Request, res: Response, next: NextFunction) => {
        let requestedDate = req.body.date
        
        try {
            const result = await this.roomService.getAgenda(requestedDate);
            if (result === null) throw new StatusError(404, "ERREUR.")
            res.status(200).json(result)
        } catch (err) {
            next(err)
        }
    }
    
    book = async (req: Request, res: Response, next: NextFunction) => {
        //TODO Book plusieurs salles ? Salle 1 pour Lundi, salle 2 Mardi ?
        const { roomId, associationId, userId, startDate, endDate, informations, title, numberOfPeople, comment } = req.body

        try {
            const result = await this.roomService.book({ roomId, associationId, userId, startDate, endDate, informations, title, numberOfPeople, comment })
            if (!result) throw new StatusError(500, 'Erreur lors de la réservation.')
            return res.status(200).json({ message: "La salle a bien été réservée." })
        } catch (err) {
            next(err)
        }
    }

    cancel = async (req: Request, res: Response, next: NextFunction) => {
        const { itemList, userId, associationId } = req.body

        try {
            if (Object.keys(itemList).length == 0) throw new StatusError(400, 'Renseigner au moins une salle.')
            const result = await this.roomService.cancel({ itemList, userId, associationId })
            if (!result) throw new StatusError(500, "Erreur lors de l'annulation.")
            return res.status(200).json({ message: "La réservation a bien été annulée." })
        } catch (err) {
            next(err)
        }
    }
}