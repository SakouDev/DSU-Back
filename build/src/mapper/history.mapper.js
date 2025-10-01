"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HistoryMapper = void 0;
const functions_1 = require("../core/functions");
class HistoryMapper {
    static mapToDto(historyList) {
        return historyList.map(history => {
            const historyRequestUser = history.requestUser;
            const historyBorrowUser = history.borrowUser;
            const historyReturnUser = history.returnUser;
            const historyAssociation = history.association;
            return {
                _id: history._id,
                requestDate: history.requestDate,
                requestUser: (0, functions_1.nameFormatter)(historyRequestUser.lastName, historyRequestUser.firstName),
                borrowDate: history.borrowDate,
                plannedBorrowDate: history.plannedBorrowDate,
                borrowCondition: history.borrowCondition ? history.borrowCondition : null,
                borrowUser: historyBorrowUser ? (0, functions_1.nameFormatter)(historyBorrowUser.lastName, historyBorrowUser.firstName) : null,
                returnDate: history.returnDate,
                plannedReturnDate: history.plannedReturnDate,
                returnCondition: history.returnCondition ? history.returnCondition : null,
                returnUser: historyReturnUser ? (0, functions_1.nameFormatter)(historyReturnUser.lastName, historyReturnUser.firstName) : null,
                item: history.item,
                type: history.type,
                association: historyAssociation ? historyAssociation.name : 'Association archivée',
                associationId: historyAssociation ? historyAssociation._id : 'Association archivée',
            };
        });
    }
}
exports.HistoryMapper = HistoryMapper;
