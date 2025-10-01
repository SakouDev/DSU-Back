import { NextFunction, Request, Response } from "express";
import { StatusError } from "../core/error";
import { IStatService } from "../core/service.interface";

export class StatHandler {

    private statService: IStatService

    constructor(service: IStatService) {
        this.statService = service
    }

    getStats = async (req: Request, res: Response, next: NextFunction) => {
        const monthFilters : number[] = req.body.monthFilters
        try {
            const result = await this.statService.typeStats(monthFilters);
            res.status(200).json(result)
        } catch (err) {
            next(err)
        }
    }

    getAssociationStats = async (req: Request, res: Response, next: NextFunction) => {
        const associationId = req.params.id
        const monthFilters : number[] = req.body.monthFilters
        try {
            const result = await this.statService.associationStats(associationId, monthFilters);
            res.status(200).json(result)
        } catch (err) {
            next(err)
        }
    }
}