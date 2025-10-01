import { UserHandler } from "../handler/user.handler";
import { UserRepository } from "../repository/user.repository";
import { UserService } from "../service/user.service";

import { ItemHandler } from "../handler/item.handler";
import { ItemRepository } from "../repository/item.repository";
import { ItemService } from "../service/item.service";

import { BookingItemHandler } from "../handler/bookingItem.handler";
import { BookingItemService } from "../service/bookingItem.service";
import { BookingItemRepository } from "../repository/bookingItem.repository";

import { RoomHandler } from "../handler/room.handler";
import { RoomService } from "../service/room.service";
import { RoomRepository } from "../repository/room.repository";

import { BookingRoomRepository } from "../repository/bookingRoom.repository";
import { BookingRoomHandler } from "../handler/bookingRoom.handler";
import { BookingRoomService } from "../service/bookingRoom.service";

import { TypeHandler } from "../handler/type.handler";
import { TypeRepository } from "../repository/type.repository";
import { TypeService } from "../service/type.service";

import { AssociationHandler } from "../handler/association.handler";
import { AssociationRepository } from "../repository/association.repository";
import { AssociationService } from "../service/association.service";

import { AuthHandler } from "../handler/authentification.handler";
import { AuthService } from "../service/authentification.service";
import { EmailService } from "../service/mail.service";
import { StatHandler } from "../handler/stat.handler";
import { StatService } from "../service/stat.service";

export const exportedUserRepository = new UserRepository
export const exportedItemRepository = new ItemRepository
export const exportedBookingItemRepository = new BookingItemRepository
export const exportedTypeRepository = new TypeRepository
export const exportedAssociationRepository = new AssociationRepository
export const exportedRoomRepository = new RoomRepository
export const exportedBookingRoomRepository = new BookingRoomRepository

export const userHandler = new UserHandler(new UserService(exportedUserRepository))
export const itemHandler = new ItemHandler(new ItemService(exportedItemRepository))
export const bookingItemHandler = new BookingItemHandler(new BookingItemService(exportedBookingItemRepository))
export const roomHandler = new RoomHandler(new RoomService(exportedRoomRepository))
export const bookingRoomHandler = new BookingRoomHandler(new BookingRoomService(exportedBookingRoomRepository))
export const typeHandler = new TypeHandler(new TypeService(exportedTypeRepository))
export const associationHandler = new AssociationHandler(new AssociationService(exportedAssociationRepository))
export const authHandler = new AuthHandler(new AuthService(exportedUserRepository, new EmailService(null)))
export const statHandler = new StatHandler(new StatService(exportedBookingItemRepository, exportedTypeRepository, exportedAssociationRepository))