import { capitalizeFirstLetter } from "../core/functions";
import { UserDTO } from "../dto/user.dto"; 

export class UserMapper {
    static mapToDto(user: UserDTO | null): UserDTO {
        if (user === null) return null as unknown as UserDTO;
        const formattedUser = {
            _id : user._id,
            lastName: capitalizeFirstLetter(user.lastName), 
            firstName: capitalizeFirstLetter(user.firstName), 
            mail: user.mail,
            admin: user.admin, 
        }
        if (user.token) Object.assign(formattedUser, { token: user.token })

        return formattedUser
    }
}