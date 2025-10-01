import { Request, Response, NextFunction } from "express";
import { StatusError } from "../core/error";
import { IBookingItemService } from "../core/service.interface";

export class BookingItemHandler {

    private bookingItemService: IBookingItemService

    constructor(service: IBookingItemService) {
        this.bookingItemService = service
    }

    cartValidation = async (req: Request, res: Response, next: NextFunction) => {
        const itemList = req.body

        try {
            const result = await this.bookingItemService.cartValidation(itemList)
            if (!result) throw new StatusError(500, 'Erreur.')
            return res.status(200).json({ message: "OK.", result })
        } catch (err) {
            next(err)
        }
    }

    getItemsTable = async (req: Request, res: Response, next: NextFunction) => {
        const { startDate, endDate } = req.body
        try {
            const result = await this.bookingItemService.findAllForTheTable(startDate, endDate);
            res.status(200).json(result)
        } catch (err) {
            next(err)
        }
    }

    getToday = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await this.bookingItemService.today();
            if (result === null) throw new StatusError(404, "Erreur today")
            res.status(200).json(result)
        } catch (err) {
            next(err)
        }
    }

    book = async (req: Request, res: Response, next: NextFunction) => {
        const { associationId, userId, plannedBorrowDate, plannedReturnDate, itemList } = req.body

        try {
            const result = await this.bookingItemService.book({ itemList, associationId, userId, plannedBorrowDate, plannedReturnDate })
            if (!result) throw new StatusError(500, 'Erreur lors de la réservation.')
            return res.status(200).json({ message: "Les matériels ont bien été réservés." })
        } catch (err) {
            next(err)
        }
    }

    borrow = async (req: Request, res: Response, next: NextFunction) => {
        const { itemList, userId, associationId } = req.body
        try {
            if (Object.keys(itemList).length == 0) throw new StatusError(400, 'Renseigner au moins un matériel.')
            const result = await this.bookingItemService.borrow({ itemList, userId, associationId })
            //TODO passer message d'erreur proprement
            //Erreurs hors de la transaction sont transmis, mais ceux dans la transaction non
            if (!result) throw new StatusError(500, "Erreur lors de l'emprunt.")
            return res.status(200).json({ message: "Les matériels ont bien été empruntés." })
        } catch (err) {
            next(err)
        }
    }

    cancel = async (req: Request, res: Response, next: NextFunction) => {
        const { itemList, userId, associationId } = req.body

        try {
            if (Object.keys(itemList).length == 0) throw new StatusError(400, 'Renseigner au moins un matériel.')
            const result = await this.bookingItemService.cancel({ itemList, userId, associationId })
            if (!result) throw new StatusError(500, "Erreur lors de l'annulation.")
            return res.status(200).json({ message: "La réservation a bien été annulée." })
        } catch (err) {
            next(err)
        }
    }

    targettedHistoryCancel = async (req: Request, res: Response, next: NextFunction) => {
        const { historyId, userId, associationId } = req.body

        try {
            const result = await this.bookingItemService.targettedHistoryCancel({ historyId, userId, associationId })
            if (!result) throw new StatusError(500, "Erreur lors de l'annulation.")
            return res.status(200).json({ message: "La réservation a bien été annulée." })
        } catch (err) {
            next(err)
        }
    }

    return = async (req: Request, res: Response, next: NextFunction) => {
        const { itemList, userId, associationId } = req.body

        try {
            if (Object.keys(itemList).length == 0) throw new StatusError(400, 'Renseigner au moins un matériel.')
            const result = await this.bookingItemService.return({ itemList, userId, associationId })
            if (!result) throw new StatusError(500, "Erreur lors du retour.")
            return res.status(200).json({ message: "Les matériels ont bien été rendus." })
        } catch (err) {
            next(err)
        }
    }
}