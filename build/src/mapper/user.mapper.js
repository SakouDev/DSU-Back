"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserMapper = void 0;
const functions_1 = require("../core/functions");
class UserMapper {
    static mapToDto(user) {
        if (user === null)
            return null;
        const formattedUser = {
            _id: user._id,
            lastName: (0, functions_1.capitalizeFirstLetter)(user.lastName),
            firstName: (0, functions_1.capitalizeFirstLetter)(user.firstName),
            mail: user.mail,
            admin: user.admin,
        };
        if (user.token)
            Object.assign(formattedUser, { token: user.token });
        return formattedUser;
    }
}
exports.UserMapper = UserMapper;
