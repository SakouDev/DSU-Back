import { capitalizeFirstLetter } from "../core/functions";
import { TypeDTO } from "../dto/type.dto"; 

export class TypeMapper {
    static mapToDto(type: TypeDTO | null): TypeDTO {
        if (type === null) return null as unknown as TypeDTO;
        return {
            _id : type._id,
            name: capitalizeFirstLetter(type.name), 
        }
    }
}