import { Request, Response, NextFunction } from "express"
import { StatusError } from "../core/error"
const jwt = require('jsonwebtoken')

export function authenticateToken(req : Request, res : Response, next : NextFunction) {

    const authHeader = req.headers['authorization']
    const token = authHeader && authHeader.split(' ')[1]

    if (token == null) throw new StatusError(401, 'Connection required.')
    
    jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err : Error) => {
        if (err) throw new StatusError(401, 'Invalid credentials.')
        next()
    })
}