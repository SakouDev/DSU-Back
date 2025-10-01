import { HistoryType } from "../database/models/history";
import { ItemType } from "../database/models/item";
import { RoomType } from "../database/models/room";
import { AssociationDTO } from "../dto/association.dto";
import { ItemDTO } from "../dto/item.dto";
import { RoomDTO } from "../dto/room.dto";
import { RoomHistoryDTO } from "../dto/roomHistory.dto";
import { UserDTO } from "../dto/user.dto";

export interface IService<T> {
    findAll(): Promise<T[]>;
    findById(id: string): Promise<T | null>;
    create(t: T): Promise<T | undefined>;
    update(t: T, id: string): Promise<boolean | string | undefined>;
    delete(id: string): Promise<boolean>;
}

export interface IUserService {
    findAll(): Promise<UserDTO[]>;
    findById(id: string): Promise<UserDTO | null>;
    create(t: UserDTO): Promise<UserDTO | undefined>;
    update(t: UserDTO, id: string): Promise<boolean | string | undefined>;
    delete(id: string): Promise<boolean>;
}

export interface IAssociationService {
    findAll(): Promise<AssociationDTO[]>;
    findById(id: string): Promise<AssociationDTO | null>;
    create(t: AssociationDTO): Promise<AssociationDTO>;
    update(data: AssociationDTO, id: string): Promise<boolean | string | undefined>;
    delete(id: string): Promise<boolean>;
}

export interface IItemService {
    findAll(): Promise<ItemDTO[]>;
    findById(id: string): Promise<ItemDTO | null>;
    create(t: ItemDTO): Promise<ItemDTO | undefined>;
    update(data: ItemDTO, id: string): Promise<boolean | string | undefined>;
    delete(id: string): Promise<boolean>;
    deleteHistory(id: string): Promise<boolean>;
    fake(data: any): Promise<ItemType[]>;
}

export interface IRoomService {
    findAll(): Promise<RoomDTO[]>;
    findById(id: string): Promise<[RoomDTO, RoomHistoryDTO[]] | null>;
    create(t: RoomDTO): Promise<RoomDTO | undefined>;
    update(data: RoomDTO, id: string): Promise<boolean | string | undefined>;
    delete(id: string): Promise<boolean>;
}

export interface IBookingItemService {
    cartValidation(data: any): Promise<ItemType[]>;
    findAllForTheTable(startDate: Date, endDate: Date): Promise<ItemDTO[]>;
    today(): Promise<any>
    book(data: any): Promise<ItemType[]>;
    borrow(data: any): Promise<ItemType[]>;
    cancel(data: any): Promise<ItemType[]>;
    targettedHistoryCancel(data: any): Promise<ItemType>;
    return(data: any): Promise<ItemType[]>;
}

export interface IBookingRoomService {
    getAgenda(date: string): Promise<any>;
    book(data: any): Promise<RoomType[]>;
    update(data: any): Promise<RoomType[]>;
    cancel(data: any): Promise<RoomType[]>;
}

export interface IAuthService {
    login(name: string, password: string): Promise<any>;
    forgottenPassword(mail: string): Promise<any>;
    resetPassword(mail: string, token: string, password: string, passwordConfirmation: string): Promise<any>;
}

export interface IStatService {
    typeStats(monthFilters: number[]): Promise<any>;
    associationStats(associationId: string, monthFilters: number[]): Promise<any>;
    stats(filters: any): Promise<any>;
}