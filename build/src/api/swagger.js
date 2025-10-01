"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.swaggerRouter = void 0;
const swaggerJsDoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');
const express = require("express");
exports.swaggerRouter = express.Router();
const swaggerOptions = {
    openapi: "3.0.1",
    swaggerDefinition: {
        info: {
            title: 'API DSU',
            description: 'SWAGGER',
            contact: {
                name: ''
            }
        },
        securityDefinitions: {
            bearerAuth: {
                type: 'apiKey',
                name: 'Authorization',
                scheme: 'bearer',
                in: 'header',
            },
        },
        security: [
            {
                bearerAuth: []
            }
        ],
    },
    apis: [`./src/controller/*.controller.ts`]
};
const swaggerOptions2 = {
    customCss: '.swagger-ui .topbar { display: none }',
    customSiteTitle: "DSU API",
};
const swaggerDocs = swaggerJsDoc(swaggerOptions);
exports.swaggerRouter.use('/', swaggerUi.serve, swaggerUi.setup(swaggerDocs, swaggerOptions2));
