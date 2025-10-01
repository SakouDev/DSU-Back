import { Router } from 'express'

import { authHandler } from "../core/initialisation";
import { authenticateToken } from '../middleware/authenticate';

export const authController = Router();

/**
 * @swagger
 * tags:
 *      name: Authentification
 *      description: Manage authentification
 */

/**
 * @openapi
 * /api/auth/login:
 *   post:
 *      tags: [Authentification]
 *      description: Login
 *      consumes:
 *       - application/json
 *      parameters:
 *       - name: JSON
 *         in: body
 *         required: true
 *         type: object
 *         default: { "mail": "vigneronlucweb@gmail.com", "password": "12344" }
 *      responses:
 *        200:
 *          description: Login.
 */
authController.post('/login', authHandler.login)

/**
 * @openapi
 * /api/auth/forgot:
 *   post:
 *      tags: [Authentification]
 *      description: Forgot password
 *      consumes:
 *       - application/json
 *      parameters:
 *       - name: JSON
 *         in: body
 *         required: true
 *         type: object
 *         default: { "mail": "vigneronlucweb@gmail.com" }
 *      responses:
 *        200:
 *          description: Forgot password.
 */
authController.post('/forgot', authHandler.forgottenPassword)

/**
 * @openapi
 * /api/auth/reset:
 *   post:
 *      tags: [Authentification]
 *      description: Reset password
 *      consumes:
 *       - application/json
 *      parameters:
 *       - name: JSON
 *         in: body
 *         required: true
 *         type: object
 *         default: { "mail": "luchenri.ferro@gmail.com", "token": "", "newPassword": "", "passwordConfirmation": "" }
 *      responses:
 *        200:
 *          description: Reset password.
 */
authController.post('/reset', authHandler.resetPassword)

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
 *         default: 
 *      responses:
 *        200:
 *          description: Get by id.
 */
// authController.get('/:id', authHandler.refreshToken)
