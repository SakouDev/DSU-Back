import { ItemDTO } from "../dto/item.dto";
import { ItemType } from "../database/models/item";
import { UserDTO } from "../dto/user.dto";
import { AssociationDTO } from "../dto/association.dto";
import { RoomType } from "../database/models/room";
import { RoomDTO } from "../dto/room.dto";
import { RoomHistoryDTO } from "../dto/roomHistory.dto";

export interface IRepository<T> {
    findAll(): Promise<T[]>;
    findById(id: string): Promise<T | null>;
    create(t: T): Promise<T>;
    update(data: T, id: string): Promise<boolean | string | undefined>;
    delete(id: string): Promise<boolean>;
}

export interface IUserRepository {
    findAll(): Promise<UserDTO[]>;
    findById(id: string): Promise<UserDTO | null>;
    findByMail(mail: string): Promise<UserDTO | null>
    create(t: UserDTO): Promise<UserDTO>;
    update(data: any, id: string): Promise<boolean | string | undefined>;
    delete(id: string): Promise<boolean>;
}

export interface IAssociationRepository {
    findAll(): Promise<AssociationDTO[]>;
    findById(id: string): Promise<AssociationDTO | null>;
    create(t: AssociationDTO): Promise<AssociationDTO>;
    update(data: AssociationDTO, id: string): Promise<boolean | string | undefined>;
    delete(id: string): Promise<boolean>;
}

export interface IItemRepository {
    findAll(): Promise<ItemDTO[]>;
    findById(id: string): Promise<ItemDTO | null>;
    create(t: ItemDTO): Promise<ItemDTO>;
    update(data: ItemDTO, id: string): Promise<boolean | string | undefined>;
    delete(id: string): Promise<boolean>;

    deleteHistory(id: string): Promise<boolean>;
    fake(data: any): Promise<ItemType[]>;
}

export interface IRoomRepository {
    findAll(): Promise<RoomDTO[]>;
    findById(id: string): Promise<[RoomDTO, RoomHistoryDTO[]] | null>;
    create(t: RoomDTO): Promise<RoomDTO | undefined>;
    update(data: RoomDTO, id: string): Promise<boolean | string | undefined>;
    delete(id: string): Promise<boolean>;
}

export interface IBookingItemRepository {
    findAllForTheTable(startDate: Date, endDate: Date): Promise<ItemDTO[]>;
    findManyById(ids: string[]): Promise<ItemType[]>;
    today(): Promise<any>;
    book(data: any): Promise<ItemType[]>;
    borrow(data: any): Promise<ItemType[]>;
    cancel(data: any): Promise<ItemType[]>;
    targettedHistoryCancel(data: any): Promise<ItemType>;
    return(data: any): Promise<ItemType[]>;
    stats(): Promise<any>;
}

export interface IBookingRoomRepository {
    getAgenda(date: string): Promise<any>;
    book(data: any): Promise<RoomType[]>;
    update(data: any): Promise<RoomType[]>;
    cancel(data: any): Promise<RoomType[]>;
}