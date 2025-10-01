export type HistoryDTO = {
    _id?: string,
    requestDate: Date,
    requestUser: string,
    plannedBorrowDate: Date,
    borrowDate: Date | null,
    borrowCondition: number | null,
    borrowUser?: string | null,
    plannedReturnDate: Date,
    returnDate?: Date | null,
    returnCondition: number | null,
    returnUser?: string | null,
    item?: string,
    type?: string,
    association?: string,
    associationId? : string
}