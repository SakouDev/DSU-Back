"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.bookingRoomController = void 0;
const express_1 = require("express");
const initialisation_1 = require("../core/initialisation");
exports.bookingRoomController = (0, express_1.Router)();
/**
 * @swagger
 * tags:
 *      name: Room Service
 *      description: Manage rooms
 */
/**
 * @openapi
 * /api/rooms/agenda:
 *   post:
 *      tags: [Room Service]
 *      description: Get agenda of given date.
 *      consumes:
 *       - application/json
 *      parameters:
 *       - name: JSON
 *         in: body
 *         required: true
 *         type: object
 *         default: { "date" : "2023-05-17" }
 *      responses:
 *        200:
 *          description: Get agenda of given date.
 */
exports.bookingRoomController.post('/agenda', initialisation_1.bookingRoomHandler.getAgenda);
/**
 * @openapi
 * /api/rooms/book:
 *  post:
 *      tags: [Room Service]
 *      description: Book rooms.
 *      consumes:
 *       - application/json
 *      parameters:
 *       - name: JSON
 *         in: body
 *         required: true
 *         type: object
 *         default: { "roomId" : "645258c6fdde0092104cc5ae", "userId": "6411df2f767715b30b11db74", "associationId" : "646b1bc483926749bfd4ec9f", "title": "Nouvelle réservation", "numberOfPeople": 3, "comment": "Test réservation salle", "informations": [{"date": "2023-05-09T08:00:00.000", "duration": 1.5},{"date":"2023-05-10T10:00:00.000", "duration": 2}] }
 *      responses:
 *        200:
 *          description: Book a room.
 */
exports.bookingRoomController.post('/book', initialisation_1.bookingRoomHandler.book);
/**
 * @openapi
 * /api/rooms/cancel:
 *  post:
 *      tags: [Room Service]
 *      description: Cancel room bookings.
 *      consumes:
 *       - application/json
 *      parameters:
 *       - name: JSON
 *         in: body
 *         required: true
 *         type: object
 *         default: { "roomList": [{"id":"6409e982cd73118c308b6234"},{"id":"6409e989cd73118c308b623d"},{"id":"6409e98ecd73118c308b6246"}], "userId": "6411df2f767715b30b11db74","associationId": "64005a682b7a129e3c80c5fd" }
 *      responses:
 *        200:
 *          description: Cancel.
 */
exports.bookingRoomController.post('/cancel', initialisation_1.bookingRoomHandler.cancel);
