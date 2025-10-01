"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.associationController = void 0;
const express_1 = require("express");
const initialisation_1 = require("../core/initialisation");
exports.associationController = (0, express_1.Router)();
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
exports.associationController.get('/', initialisation_1.associationHandler.getAssociations);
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
exports.associationController.get('/:id', initialisation_1.associationHandler.getAssociationById);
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
exports.associationController.post('/', initialisation_1.associationHandler.createAssociation);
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
exports.associationController.put('/:id', initialisation_1.associationHandler.updateAssociation);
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
exports.associationController.delete('/:id', initialisation_1.associationHandler.deleteAssociation);
