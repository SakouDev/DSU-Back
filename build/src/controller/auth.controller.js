"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authController = void 0;
const express_1 = require("express");
const initialisation_1 = require("../core/initialisation");
exports.authController = (0, express_1.Router)();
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
exports.authController.post('/login', initialisation_1.authHandler.login);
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
exports.authController.post('/forgot', initialisation_1.authHandler.forgottenPassword);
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
exports.authController.post('/reset', initialisation_1.authHandler.resetPassword);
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
