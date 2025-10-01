"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.roomController = void 0;
const express_1 = require("express");
const initialisation_1 = require("../core/initialisation");
exports.roomController = (0, express_1.Router)();
/**
 * @swagger
 * tags:
 *      name: Rooms
 *      description: Room CRUD
 */
/**
 * @openapi
 * /api/rooms:
 *   get:
 *      tags: [Rooms]
 *      description: Get list of rooms
 *      responses:
 *        200:
 *          description: Get all.
 */
exports.roomController.get('/', initialisation_1.roomHandler.getRooms);
/**
 * @openapi
 * /api/rooms/{id}:
 *   get:
 *      tags: [Rooms]
 *      description: Get room by id.
 *      parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         type: string
 *         default: 644a9162cf0d40423f21abb5
 *      responses:
 *        200:
 *          description: Get by id.
 */
exports.roomController.get('/:id', initialisation_1.roomHandler.getRoomById);
/**
 * @openapi
 * /api/rooms:
 *   post:
 *      tags: [Rooms]
 *      description: Create a new room.
 *      consumes:
 *       - application/json
 *      parameters:
 *       - name: JSON
 *         in: body
 *         required: true
 *         type: object
 *         default: { "name" : "testRoomCreate", "floor": 1 }
 *      responses:
 *        200:
 *          description: Create.
 */
exports.roomController.post('/', initialisation_1.roomHandler.createRoom);
/**
 * @openapi
 * /api/rooms/{id}:
 *  put:
 *      tags: [Rooms]
 *      description: Update a room.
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
 *         default: { "name" : "testRoomUpdate", "floor": 1 }
 *      responses:
 *        200:
 *          description: Update.
 */
exports.roomController.put('/:id', initialisation_1.roomHandler.updateRoom);
/**
 * @openapi
 * /api/rooms/{id}:
 *  delete:
 *      tags: [Rooms]
 *      description: Delete a room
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
exports.roomController.delete('/:id', initialisation_1.roomHandler.deleteRoom);
