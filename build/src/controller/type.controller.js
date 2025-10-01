"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.typeController = void 0;
const express_1 = require("express");
const initialisation_1 = require("../core/initialisation");
exports.typeController = (0, express_1.Router)();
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
exports.typeController.get('/', initialisation_1.typeHandler.getTypes);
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
exports.typeController.get('/:id', initialisation_1.typeHandler.getTypeById);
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
exports.typeController.post('/', initialisation_1.typeHandler.createType);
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
exports.typeController.put('/:id', initialisation_1.typeHandler.updateType);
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
exports.typeController.delete('/:id', initialisation_1.typeHandler.deleteType);
