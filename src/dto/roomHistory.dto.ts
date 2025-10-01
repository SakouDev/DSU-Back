export type RoomHistoryDTO = {
    _id?: string,
    requestDate: Date,
    requestUser: string,
    startDate: Date,
    endDate: Date,
    informations: [{
        day: Date,
        duration: number
    }],
    room: string,
    association: string,
    title: string;
    numberOfPeople: number;
    comment: string;
    status?: number
}