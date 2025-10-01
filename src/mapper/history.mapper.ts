import { HistoryDTO } from "../dto/history.dto";
import { UserDTO } from "../dto/user.dto";
import { AssociationDTO } from "../dto/association.dto";
import { nameFormatter } from "../core/functions";
import { TypeDTO } from "../dto/type.dto";

export class HistoryMapper {

    static mapToDto(historyList: HistoryDTO[]): HistoryDTO[] {
        return historyList.map(history => {
            const historyRequestUser: UserDTO = history.requestUser as unknown as UserDTO
            const historyBorrowUser: UserDTO = history.borrowUser as unknown as UserDTO
            const historyReturnUser: UserDTO = history.returnUser as unknown as UserDTO
            const historyAssociation: AssociationDTO = history.association as unknown as AssociationDTO
            return {
                _id: history._id,
                requestDate: history.requestDate,
                requestUser: nameFormatter(historyRequestUser.lastName, historyRequestUser.firstName),
                borrowDate: history.borrowDate,
                plannedBorrowDate: history.plannedBorrowDate,
                borrowCondition: history.borrowCondition ? history.borrowCondition : null,
                borrowUser: historyBorrowUser ? nameFormatter(historyBorrowUser.lastName, historyBorrowUser.firstName) : null,
                returnDate: history.returnDate,
                plannedReturnDate: history.plannedReturnDate,
                returnCondition: history.returnCondition ? history.returnCondition : null,
                returnUser: historyReturnUser ? nameFormatter(historyReturnUser.lastName, historyReturnUser.firstName) : null,
                item: history.item,
                type: history.type,
                association: historyAssociation ? historyAssociation.name : 'Association archivée',
                associationId: historyAssociation ? historyAssociation._id : 'Association archivée',
            }
        })
    }
}