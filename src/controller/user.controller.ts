import { Router } from 'express'

import { userHandler } from "../core/initialisation";

export const userController = Router();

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
userController.get('/', userHandler.getUsers)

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
userController.get('/:id', userHandler.getUserById)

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
userController.post('/', userHandler.createUser)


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
userController.put('/:id', userHandler.updateUser)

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
userController.delete('/:id', userHandler.deleteUser)