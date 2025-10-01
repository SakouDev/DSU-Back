export type AssociationDTO = {
    _id?: string,
    name: string,
    manager: string,
    address: string,
    phone: string,
    mail: string,
    bookings?: string[],
    items?: string[],
    subscription?: Date | boolean
}