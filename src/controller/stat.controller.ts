import { Router } from 'express'

import { statHandler } from "../core/initialisation";

export const statController = Router();

/**
 * @swagger
 * tags:
 *      name: Stats
 *      description: Manage stats
 */

/**
 * @openapi
 * /api/stats:
 *   post:
 *      tags: [Stats]
 *      description: Get stats
 *      consumes:
 *       - application/json
 *      parameters:
 *       - name: JSON
 *         in: body
 *         required: true
 *         type: object
 *         default: { "monthFilters": [] }
 *      responses:
 *        200:
 *          description: Get stats.
 */
statController.post('/', statHandler.getStats)

/**
 * @openapi
 * /api/stats/{id}:
 *   post:
 *      tags: [Stats]
 *      description: Get association stats
 *      consumes:
 *       - application/json
 *      parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         type: string
 *         default: 6442e152ed0fd616e110f713
 *       - name: JSON
 *         in: body
 *         required: true
 *         type: object
 *         default: { "monthFilters": [] }
 *      responses:
 *        200:
 *          description: Get stats from that association.
 */
statController.post('/:id', statHandler.getAssociationStats)