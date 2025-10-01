"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userController = void 0;
const express_1 = require("express");
const initialisation_1 = require("../core/initialisation");
exports.userController = (0, express_1.Router)();
/**
 * @swagger
 * tags:
 *      name: Users
 *      description: User CRUD
 */
/**
 * @openapi
 * /api/users:
 *   get:
 *      tags: [Users]
 *      description: Get list of users
 *      responses:
 *        200:
 *          description: Get all.
 */
exports.userController.get('/', initialisation_1.userHandler.getUsers);
/**
 * @openapi
 * /api/users/{id}:
 *   get:
 *      tags: [Users]
 *      description: Get user by id.
 *      parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         user: string
 *         default: 63fe16d19ea994f7483f2adc
 *      responses:
 *        200:
 *          description: Get by id.
 */
exports.userController.get('/:id', initialisation_1.userHandler.getUserById);
/**
 * @openapi
 * /api/users:
 *   post:
 *      tags: [Users]
 *      description: Create a new user.
 *      consumes:
 *       - application/json
 *      parameters:
 *       - name: JSON
 *         in: body
 *         required: true
 *         user: object
 *         default: { "firstName": "Luc", "lastName": "FERRO", "mail": "test@test.fr", "password": "1234" }
 *      responses:
 *        200:
 *          description: Create.
 */
exports.userController.post('/', initialisation_1.userHandler.createUser);
/**
 * @openapi
 * /api/users/{id}:
 *  put:
 *      tags: [Users]
 *      description: Update a user.
 *      consumes:
 *       - application/json
 *      parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         user: string
 *         default: 63fe16d19ea994f7483f2adc
 *       - name: JSON
 *         in: body
 *         required: true
 *         user: object
 *         default: { "firstName": "Luc", "lastName": "FERRO", "mail": "test@test.fr", "password": "1234" }
 *      responses:
 *        200:
 *          description: Update.
 */
exports.userController.put('/:id', initialisation_1.userHandler.updateUser);
/**
 * @openapi
 * /api/users/{id}:
 *  delete:
 *      tags: [Users]
 *      description: Delete a user
 *      parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         user: string
 *         default: 63fe16d19ea994f7483f2adc
 *      responses:
 *        200:
 *          description: Delete.
 */
exports.userController.delete('/:id', initialisation_1.userHandler.deleteUser);
