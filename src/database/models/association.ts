import mongoose from "mongoose";

const associationSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true
        },
        manager: {
            type: String,
            required: true
        },
        address: {
            type: String,
            required: true
        },
        phone: {
            type: String,
            required: true
        },
        mail: {
            type: String,
            required: true
        },
        bookings: [{
            type: mongoose.Schema.Types.ObjectId,
            ref: "Item"
        }],
        items: [{
            type: mongoose.Schema.Types.ObjectId,
            ref: "Item"
        }],
        subscription: {
            type: mongoose.Schema.Types.Mixed,
            required: false,
            default: false
        },







        //TODO Extra info
        // abbreviation: {
        //     type: String,
        //     required: true
        // },
        // secondaryAddress: {
        //     type: String,
        //     required: false
        // },
        // website: {
        //     type: String,
        //     required: false
        // },
        // //TODO ??? Président, trésorier, secrétaire
        // // managerTeam: [{
        // //     type: String,
        // //     required: false
        // // }],
        // members: {
        //     type: Number,
        //     required: true
        // },
        // employees: {
        //     type: Number,
        //     required: true
        // },
        // //TODO ?
        // // montantAdhesion??: {
        // //     type: String,
        // //     required: false
        // // },
        // // Activités, Lieux, Horaires, Permanences ???
        // //Date déclaration à la préfecture, N°W62, N° SIRET, Code APE, Lieu, Numéro enregistrement à la sous prefecture (VALDEC), affiliations, agréments
        // //Attentes et besoins: formations ???
        // //Debats: ???
        // //Internet:
        // miniWebsiteCreation: {
        //     type: Boolean,
        //     required: true
        // },
        // announcements: {
        //     type: Boolean,
        //     required: true
        // }
    }
)

export interface AssociationType extends mongoose.Document {
    name: string;
    manager: string;
    address: string;
    phone: string;
    mail: string;
    bookings: mongoose.Types.ObjectId[];
    items: mongoose.Types.ObjectId[];
    subscription?: Date;
}

export const Association = mongoose.model('Association', associationSchema)