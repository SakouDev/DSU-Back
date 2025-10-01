import { Router } from 'express'

import { roomHandler } from "../core/initialisation";

export const roomController = Router();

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
roomController.get('/', roomHandler.getRooms)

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
roomController.get('/:id', roomHandler.getRoomById)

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
roomController.post('/', roomHandler.createRoom)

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
roomController.put('/:id', roomHandler.updateRoom)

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
roomController.delete('/:id', roomHandler.deleteRoom)