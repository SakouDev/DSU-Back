"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.itemController = void 0;
const express_1 = require("express");
const initialisation_1 = require("../core/initialisation");
exports.itemController = (0, express_1.Router)();
/**
 * @swagger
 * tags:
 *      name: Items
 *      description: Item CRUD
 */
/**
 * @openapi
 * /api/items:
 *   get:
 *      tags: [Items]
 *      description: Get list of items
 *      responses:
 *        200:
 *          description: Get all.
 */
exports.itemController.get('/', initialisation_1.itemHandler.getItems);
/**
 * @openapi
 * /api/items/{id}:
 *   get:
 *      tags: [Items]
 *      description: Get item by id.
 *      parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         type: string
 *         default: 63e4f22ac5c550de4aac8f57
 *      responses:
 *        200:
 *          description: Get by id.
 */
exports.itemController.get('/:id', initialisation_1.itemHandler.getItemById);
/**
 * @openapi
 * /api/items:
 *   post:
 *      tags: [Items]
 *      description: Create a new item.
 *      consumes:
 *       - application/json
 *      parameters:
 *       - name: JSON
 *         in: body
 *         required: true
 *         type: object
 *         default: { "name" : "testItemCreate", "type": "63ff23e47fa16d70b5ec364b", "condition": 2 }
 *      responses:
 *        200:
 *          description: Create.
 */
exports.itemController.post('/', initialisation_1.itemHandler.createItem);
/**
 * @openapi
 * /api/items/{id}:
 *  put:
 *      tags: [Items]
 *      description: Update a item.
 *      consumes:
 *       - application/json
 *      parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         type: string
 *         default: 63ff5b32d055ef8b7c11e979
 *       - name: JSON
 *         in: body
 *         required: true
 *         type: object
 *         default: { "name" : "testItemUpdate", "type": "63fe16d19ea994f7483f2adc", "condition" : 2, "repair": false }
 *      responses:
 *        200:
 *          description: Update.
 */
exports.itemController.put('/:id', initialisation_1.itemHandler.updateItem);
/**
 * @openapi
 * /api/items/{id}:
 *  delete:
 *      tags: [Items]
 *      description: Delete a item
 *      parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         type: string
 *         default: 63ff5b32d055ef8b7c11e979
 *      responses:
 *        200:
 *          description: Delete.
 */
exports.itemController.delete('/:id', initialisation_1.itemHandler.deleteItem);
/**
 * @openapi
 * /api/items/{id}/wipe:
 *  delete:
 *      tags: [Items]
 *      description: Delete a item history
 *      parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         type: string
 *         default: 63ff5b32d055ef8b7c11e979
 *      responses:
 *        200:
 *          description: Delete.
 */
exports.itemController.delete('/:id/wipe', initialisation_1.itemHandler.deleteItemHistory);
/**
 * @openapi
 * /api/items/fake:
 *  post:
 *      tags: [Items]
 *      description: Book items.
 *      consumes:
 *       - application/json
 *      parameters:
 *       - name: JSON
 *         in: body
 *         required: true
 *         type: object
 *         default: { "itemList": [{"id":"64088cd92920e8521bbfa2b7", "condition": 4},{"id":"64088cde2920e8521bbfa2b9", "condition": 3},{"id":"64088ce22920e8521bbfa2bb", "condition": 2}], "userId": "64479099d5d2ff7245c6e37d","associationId": "64478c45a2289bb89d1e0c05", "borrowBool" : false, "plannedBorrowDate": "2023-03-08", "returnBool": false, "plannedReturnDate" : "2023-03-15" }
 *      responses:
 *        200:
 *          description: Fake.
 */
exports.itemController.post('/fake', initialisation_1.itemHandler.fake);
