"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.statController = void 0;
const express_1 = require("express");
const initialisation_1 = require("../core/initialisation");
exports.statController = (0, express_1.Router)();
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
exports.statController.post('/', initialisation_1.statHandler.getStats);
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
exports.statController.post('/:id', initialisation_1.statHandler.getAssociationStats);
