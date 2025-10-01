export type ItemDTO = {
    _id?: string,
    name: string,
    type: string,
    condition: number,
    repair?: boolean,
    history?: any,
    createdAt?: Date,
    updatedAt?: Date,
    available?: boolean
}