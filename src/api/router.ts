import { Router } from "express";
import { swaggerRouter } from "./swagger"

import { userController } from "../controller/user.controller";
import { itemController } from "../controller/item.controller";
import { bookingItemController } from "../controller/bookingItem.controller";
import { roomController } from "../controller/room.controller";
import { bookingRoomController } from "../controller/bookingRoom.controller";
import { typeController } from "../controller/type.controller";
import { associationController } from "../controller/association.controller";
import { authController } from "../controller/auth.controller";
import { statController } from "../controller/stat.controller";

export const router = Router()

router.use('/docs', swaggerRouter)
router.use('/users', userController)
router.use('/items', itemController)
router.use('/bookingitems', bookingItemController)
router.use('/rooms', roomController)
router.use('/rooms', bookingRoomController)
router.use('/types', typeController)
router.use('/associations', associationController)
router.use('/auth', authController)
router.use('/stats', statController)

router.use('*', (req, res) => {
    return res.status(404).json({ message: 'Ressource not found.' })
})