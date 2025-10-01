import { Router } from 'express'

import { typeHandler } from "../core/initialisation";

export const typeController = Router();

/**
 * @swagger
 * tags:
 *      name: Types
 *      description: Type CRUD
 */

/**
 * @openapi
 * /api/types:
 *   get:
 *      tags: [Types]
 *      description: Get list of types
 *      responses:
 *        200:
 *          description: Get all.
 */
typeController.get('/', typeHandler.getTypes)

/**
 * @openapi
 * /api/types/{id}:
 *   get:
 *      tags: [Types]
 *      description: Get type by id.
 *      parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         type: string
 *         default: 63fe16d19ea994f7483f2adc
 *      responses:
 *        200:
 *          description: Get by id.
 */
typeController.get('/:id', typeHandler.getTypeById)

/**
 * @openapi
 * /api/types:
 *   post:
 *      tags: [Types]
 *      description: Create a new type.
 *      consumes:
 *       - application/json
 *      parameters:
 *       - name: JSON
 *         in: body
 *         required: true
 *         type: object
 *         default: { "name": "mobilier" }
 *      responses:
 *        200:
 *          description: Create.
 */
typeController.post('/', typeHandler.createType)


/**
 * @openapi
 * /api/types/{id}:
 *  put:
 *      tags: [Types]
 *      description: Update a type.
 *      consumes:
 *       - application/json
 *      parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         type: string
 *         default: 63fe16d19ea994f7483f2adc
 *       - name: JSON
 *         in: body
 *         required: true
 *         type: object
 *         default: { "name": "mobilier" }
 *      responses:
 *        200:
 *          description: Update.
 */
typeController.put('/:id', typeHandler.updateType)

/**
 * @openapi
 * /api/types/{id}:
 *  delete:
 *      tags: [Types]
 *      description: Delete a type
 *      parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         type: string
 *         default: 63fe16d19ea994f7483f2adc
 *      responses:
 *        200:
 *          description: Delete.
 */
typeController.delete('/:id', typeHandler.deleteType)