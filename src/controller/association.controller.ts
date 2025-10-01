import { Router } from 'express'

import { associationHandler } from "../core/initialisation";

export const associationController = Router();

/**
 * @swagger
 * tags:
 *      name: Associations
 *      description: Association CRUD
 */

/**
 * @openapi
 * /api/associations:
 *   get:
 *      tags: [Associations]
 *      description: Get list of associations
 *      responses:
 *        200:
 *          description: Get all.
 */
associationController.get('/', associationHandler.getAssociations)

/**
 * @openapi
 * /api/associations/{id}:
 *   get:
 *      tags: [Associations]
 *      description: Get association by id.
 *      parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         association: string
 *         default: 
 *      responses:
 *        200:
 *          description: Get by id.
 */
associationController.get('/:id', associationHandler.getAssociationById)

/**
 * @openapi
 * /api/associations:
 *   post:
 *      tags: [Associations]
 *      description: Create a new association.
 *      consumes:
 *       - application/json
 *      parameters:
 *       - name: JSON
 *         in: body
 *         required: true
 *         association: object
 *         default: { "name": "FC Boulogne", "manager": "Monsieur", "address": "Place du Crabe", "phone": "0123456789", "mail": "crab.crab@crab.fr", "subscription": false }
 *      responses:
 *        200:
 *          description: Create.
 */
associationController.post('/', associationHandler.createAssociation)

/**
 * @openapi
 * /api/associations/{id}:
 *  put:
 *      tags: [Associations]
 *      description: Update a association.
 *      consumes:
 *       - application/json
 *      parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         association: string
 *         default: 
 *       - name: JSON
 *         in: body
 *         required: true
 *         association: object
 *         default: { "name": "FC Boulogne", "manager": "Monsieur", "address": "Place du Crabe", "phone": "0123456789", "mail": "crab.crab@crab.fr", "subscription": false }
 *      responses:
 *        200:
 *          description: Update.
 */
associationController.put('/:id', associationHandler.updateAssociation)

/**
 * @openapi
 * /api/associations/{id}:
 *  delete:
 *      tags: [Associations]
 *      description: Delete a association
 *      parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         association: string
 *         default: 
 *      responses:
 *        200:
 *          description: Delete.
 */
associationController.delete('/:id', associationHandler.deleteAssociation)